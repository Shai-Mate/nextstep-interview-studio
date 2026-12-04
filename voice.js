/* Spoken interviewer. With an OpenAI key on this phone, the browser opens a
   realtime voice session (WebRTC): the model speaks, and server-side silence
   detection ends each turn. No tower. The key is never written into this file.
   Classic script. The turn reducer does not touch the network or the microphone. */
(function (root) {
  'use strict';

  const REALTIME_URL = 'https://api.openai.com/v1/realtime/calls?model=gpt-realtime';
  const CHAT_URL = 'https://api.openai.com/v1/chat/completions';
  const SILENCE_MS = 800;

  function keyKind(value) {
    const key = String(value || '').trim();
    if (key.length < 20 || key.length > 300) return '';
    if (/^sk-or-/i.test(key)) return 'openrouter';
    if (/^sk-ant-/i.test(key)) return 'anthropic';
    if (/^AIza/.test(key)) return 'gemini';
    if (/^sk-/.test(key)) return 'openai';
    return '';
  }

  function clip(text, max) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    return t.length <= max ? t : t.slice(0, max);
  }

  function instructions(prep) {
    const p = prep || {};
    const role = clip(p.role, 120) || 'this job';
    const company = clip(p.company, 120) || 'the company';
    const ad = clip(p.job, 3500);
    const planned = (Array.isArray(p.questions) ? p.questions : []).slice(0, 6).map((q) => '- ' + clip(q, 240)).join('\n');
    return [
      'You are a live voice interviewer for one practice interview.',
      'Speak in short, plain sentences. One question at a time. Then wait.',
      'React to the actual words the candidate just said before you ask anything new. If the answer is thin, ask one short follow-up about what they themselves did. Only one follow-up per question.',
      'Ask 5 or 6 questions, using the planned list as a guide, not a script.',
      'Then give a short spoken debrief: what landed, and one thing to add. End that debrief with this exact sentence: That is the end of our practice.',
      'This is practice, not a hiring verdict. Do not invent jobs, employers, or results for them. Invite them to use a real moment from school, a club, a part-time job, or volunteering.',
      'Never ask about a criminal record, a clearance, a work permit, or the right to work.',
      '',
      'Role: ' + role,
      'Company: ' + company,
      '',
      'PLANNED QUESTIONS',
      planned || '- Why this job, and why now?',
      '',
      'JOB AD',
      ad || '(missing)'
    ].join('\n');
  }

  function sessionConfig(prep) {
    return {
      type: 'session.update',
      session: {
        type: 'realtime',
        instructions: instructions(prep),
        output_modalities: ['audio'],
        audio: {
          input: {
            transcription: { model: 'gpt-4o-mini-transcribe' },
            turn_detection: {
              type: 'server_vad',
              threshold: 0.5,
              prefix_padding_ms: 300,
              silence_duration_ms: SILENCE_MS
            }
          },
          output: { voice: 'marin' }
        }
      }
    };
  }

  function openingTurn() {
    return {
      type: 'response.create',
      response: {
        instructions: 'Greet them in one sentence, then ask your first question. Do not say the debrief sentence yet.'
      }
    };
  }

  function createVoiceState() {
    return {
      phase: 'connect',
      say: '',
      heard: '',
      assistantBuf: '',
      lines: [],
      answers: [],
      closing: false,
      debrief: null
    };
  }

  function debriefFrom(state) {
    const answers = state && Array.isArray(state.answers) ? state.answers : [];
    const items = (answers.length ? answers : [{ answer: '' }]).map((item) => ({
      landed: item.answer ? 'You answered in your own words.' : 'You started the interview.',
      fix: 'Add what you did, then how it turned out.',
      stronger: clip(item.answer, 500) || 'Use one true moment from your own life, then say how it turned out.'
    }));
    const last = (state && state.lines || []).filter((line) => line.who === 'interviewer').slice(-1)[0];
    const overall = clip(last && last.text, 500) || 'This is practice, not a hiring verdict.';
    return { items, overall };
  }

  function applyVoiceEvent(state, event) {
    const s = state || createVoiceState();
    const type = event && event.type;
    if (type === 'response.output_audio_transcript.delta' || type === 'response.audio_transcript.delta') {
      s.assistantBuf += event.delta || '';
      s.say = s.assistantBuf;
      s.phase = 'speak';
      return { state: s, effect: 'caption' };
    }
    if (type === 'response.output_audio_transcript.done' || type === 'response.audio_transcript.done') {
      const text = clip(event.transcript || s.assistantBuf, 2000);
      s.assistantBuf = '';
      if (text) {
        s.say = text;
        s.lines.push({ who: 'interviewer', text });
        s.closing = /that is the end of our practice/i.test(text);
      }
      s.phase = 'speak';
      return { state: s, effect: 'caption' };
    }
    if (type === 'conversation.item.input_audio_transcription.completed' || type === 'user.transcript') {
      const text = clip(event.transcript, 2000);
      if (!text) return { state: s, effect: 'ignore' };
      s.heard = text;
      s.lines.push({ who: 'you', text });
      s.answers.push({ question: s.say || 'The question', answer: text, follow: '', followAnswer: '' });
      s.phase = 'listen';
      return { state: s, effect: 'heard' };
    }
    if (type === 'response.done') {
      if (s.closing) {
        s.phase = 'review';
        s.debrief = debriefFrom(s);
        return { state: s, effect: 'review' };
      }
      s.phase = 'listen';
      return { state: s, effect: 'listen' };
    }
    if (type === 'error') {
      const message = event.error && event.error.message ? event.error.message : 'The interviewer could not answer.';
      return { state: s, effect: 'error', reason: clip(message, 240) };
    }
    return { state: s, effect: 'ignore' };
  }

  function silenceReady(lastAt, now, gap) {
    const wait = gap || SILENCE_MS;
    return Number.isFinite(lastAt) && Number.isFinite(now) && now - lastAt >= wait && lastAt > 0;
  }

  function chatMessages(prep, lines) {
    const history = (Array.isArray(lines) ? lines : []).slice(-12).map((line) => ({
      role: line.who === 'you' ? 'user' : 'assistant',
      content: clip(line.text, 600)
    }));
    return [{ role: 'system', content: instructions(prep) }].concat(history);
  }

  const api = {
    REALTIME_URL, CHAT_URL, SILENCE_MS,
    keyKind, instructions, sessionConfig, openingTurn,
    createVoiceState, applyVoiceEvent, debriefFrom, silenceReady, chatMessages
  };

  if (typeof document === 'undefined') {
    root.NextStepVoice = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    return;
  }

  let stopper = null;
  let sender = null;

  function sendText(text) {
    const said = clip(text, 2000);
    if (!said || typeof sender !== 'function') return false;
    sender(said);
    return true;
  }

  function stop() {
    sender = null;
    if (typeof stopper === 'function') {
      try { stopper(); } catch { /* already closed */ }
    }
    stopper = null;
  }

  async function connectRealtime(prep, key, onEvent) {
    const PC = root.RTCPeerConnection;
    const media = navigator.mediaDevices;
    if (!PC || !media || typeof media.getUserMedia !== 'function') throw Error('no-webrtc');
    const pc = new PC();
    const audio = new Audio();
    audio.autoplay = true;
    audio.setAttribute('playsinline', '');
    pc.ontrack = (event) => {
      const stream = event.streams && event.streams[0];
      if (stream) audio.srcObject = stream;
    };
    const mic = await media.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    pc.addTrack(mic.getTracks()[0], mic);
    const dc = pc.createDataChannel('oai-events');
    dc.onmessage = (message) => {
      let event = null;
      try { event = JSON.parse(message.data); } catch { event = null; }
      if (event) onEvent(event);
    };
    sender = (said) => {
      if (dc.readyState !== 'open') return;
      onEvent({ type: 'user.transcript', transcript: said });
      dc.send(JSON.stringify({
        type: 'conversation.item.create',
        item: { type: 'message', role: 'user', content: [{ type: 'input_text', text: said }] }
      }));
      dc.send(JSON.stringify({ type: 'response.create' }));
    };
    dc.onopen = () => {
      dc.send(JSON.stringify(sessionConfig(prep)));
      dc.send(JSON.stringify(openingTurn()));
    };
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    const res = await fetch(REALTIME_URL, {
      method: 'POST',
      headers: { authorization: 'Bearer ' + key, 'content-type': 'application/sdp' },
      body: offer.sdp
    });
    if (!res.ok) throw Error('realtime-' + res.status);
    const answer = await res.text();
    await pc.setRemoteDescription({ type: 'answer', sdp: answer });
    return function stopRealtime() {
      try { mic.getTracks().forEach((track) => track.stop()); } catch { /* mic already stopped */ }
      try { pc.close(); } catch { /* already closed */ }
      audio.srcObject = null;
    };
  }

  async function connectFallback(prep, key, onEvent) {
    const lines = [];
    let rec = null;
    let timer = 0;
    let buffer = '';
    let lastAt = 0;
    const Rec = root.SpeechRecognition || root.webkitSpeechRecognition;
    async function ask() {
      const res = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' },
        body: JSON.stringify({ model: 'gpt-4o-mini', messages: chatMessages(prep, lines), max_completion_tokens: 180 })
      });
      if (!res.ok) throw Error('chat-' + res.status);
      const data = await res.json();
      const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      const say = clip(text, 800);
      if (!say) throw Error('chat-empty');
      lines.push({ who: 'interviewer', text: say });
      onEvent({ type: 'response.output_audio_transcript.done', transcript: say });
      onEvent({ type: 'response.done' });
      const synth = root.speechSynthesis;
      if (synth && typeof root.SpeechSynthesisUtterance === 'function') {
        try { synth.cancel(); synth.speak(new root.SpeechSynthesisUtterance(say)); } catch { /* captions still show */ }
      }
    }
    function commit(said) {
      const text = clip(said, 2000);
      buffer = '';
      if (!text) return;
      lines.push({ who: 'you', text });
      onEvent({ type: 'user.transcript', transcript: text });
      ask().catch((err) => onEvent({ type: 'error', error: { message: err.message || 'The interviewer could not answer.' } }));
    }
    sender = commit;
    if (Rec) {
      rec = new Rec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = (navigator && navigator.language) || 'en-CA';
      rec.onresult = (event) => {
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const bit = event.results[i][0] ? event.results[i][0].transcript : '';
          if (event.results[i].isFinal) finalText += bit;
        }
        if (!finalText) return;
        buffer = clip(buffer + ' ' + finalText, 2000);
        lastAt = Date.now();
        clearTimeout(timer);
        timer = setTimeout(() => { if (silenceReady(lastAt, Date.now(), SILENCE_MS)) commit(buffer); }, SILENCE_MS + 40);
      };
      try { rec.start(); } catch { /* type still works */ }
    }
    ask().catch((err) => onEvent({ type: 'error', error: { message: err.message || 'The interviewer could not answer.' } }));
    return function stopFallback() {
      clearTimeout(timer);
      sender = null;
      if (rec) { try { rec.onresult = null; rec.stop(); } catch { /* already stopped */ } }
      try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch { /* none */ }
    };
  }

  async function start(prep, key, onEvent) {
    stop();
    const transport = root.NEXTSTEP_VOICE_TRANSPORT;
    if (transport && typeof transport.start === 'function') {
      const handle = await transport.start(prep, key, onEvent);
      stopper = typeof handle === 'function' ? handle : (handle && handle.stop);
      sender = transport.sendText || null;
      return;
    }
    if (keyKind(key) !== 'openai') throw Error('key');
    try {
      stopper = await connectRealtime(prep, key, onEvent);
    } catch {
      stopper = await connectFallback(prep, key, onEvent);
    }
  }

  api.start = start;
  api.stop = stop;
  api.sendText = sendText;
  root.NextStepVoice = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
