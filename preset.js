/* A finished preparation opened from a link, for one person and one job.
   Nothing here calls the network. A normal visit, with no ?preset=, is unchanged.
   Classic script. Loaded before app.js. */
(function (root) {
  'use strict';

  const ID = 'zach-middlebox';

  const AD = `Middlebox is hiring a Retail Sales Coordinator in Vancouver.

About Middlebox
Middlebox (middlebox.com) is a boutique consulting agency that helps high-growth, digitally native consumer brands launch in US specialty retail stores. We work with standout brands across beauty, personal care, wellness, and home goods, brands like Vacation, Saltyface, Fishwife, Rocco, Magic Molecule, and more. Our work spans retail strategy, outreach, sell-in, account management, and operational execution. We sell into top-tier retail accounts like Nordstrom, Bloomingdale's, Goop, Erewhon, Ulta, Sephora, and hundreds of leading indie retailers. Our lean, remote team of industry veterans is known for deep relationships and a hands-on approach to driving sales with the most influential retailers in the US.

About the role
We're seeking a Retail Sales Coordinator to drive outbound sales for our clients in the indie and specialty channel: building prospect lists, running cold outreach, tracking retail conversations, and most importantly, closing sales. You'll help strengthen relationships with existing retail partners and open doors to new ones. The role works closely across our retail team and interfaces with our clients' senior leadership, so strong organizational and communication skills are essential. This role is highly cross-functional and offers real upward mobility. Our team is remote across the US, and this is the role that starts our Vancouver chapter: you'd be our first hire on the ground here, working directly with our founder to build a local hub.

This position starts as a month-to-month contract with a path to full-time. It's remote to start, with a move to a hybrid schedule (roughly 3 days a week from a Vancouver coworking space) planned for the new year. We also offer Summer Fridays year-round.

What you'll be doing
- Build monthly prospect lists for each client account, researching highly qualified indie and boutique retailers across grocery, wellness, salons, and other channels that align with each brand's positioning and target customer.
- Conduct cold outreach to prospective retail partners via email, phone, and LinkedIn, managing follow ups and moving qualified opportunities through the pipeline toward an opening order.
- Coordinate sample send outs to qualified prospective accounts, including tracking samples and following up after delivery.
- Schedule and lead initial calls with retail buyers to introduce the brand and answer questions.
- Audit, update, and build reporting in our internal CRMs.
- Maintain accurate, up-to-date account and opportunity records in HubSpot.
- Become an expert in Faire, keeping our clients' profiles optimized.
- Establish reporting best practices across our brands, combining CRM data with your own industry research.
- Assist in preparing retail materials, presentations, and product information packs.
- Coordinate closely with the retail team on new leads and opportunities.
- Support administrative tasks for ongoing projects and larger account setups, including retailer setup forms, product information, and onboarding.
- Visit stores in your area regularly to monitor product placement and competitor activity.
- Travel quarterly to US cities like New York, Los Angeles, and Miami for trade shows, retail tours, and buyer meetings.

What we're looking for
- Degree in any discipline. Analytical or quantitative fields are a plus.
- Open to recent graduates. 1-2 years in sales, client service, or another fast-paced environment is a bonus.
- Sharp and quick to learn, with the analytical chops to turn messy data into a clear recommendation.
- Highly motivated and comfortable working independently. You chase down leads and problems instead of waiting to be told.
- Highly computer-literate and fast to pick up new tools (CRMs, spreadsheets, AI tools).
- Extremely detail-oriented with strong organizational skills.
- Personable and confident with buyers, and persistent with follow-up.
- Based in Vancouver and able to travel to the US quarterly.

Why apply
- Starting compensation of $50,000 CAD.
- Starts as a month-to-month contract, with an opportunity to transition to full-time in 2027.
- Get in on the ground floor as Middlebox's founding Vancouver hire.
- Potential for annual bonuses based on company performance.
- Quarterly trips to US cities like NY, LA, and Miami.
- Summer Fridays year-round, as long as key deliverables are met.
- Plenty of free products from our clients.

Questions: hi@middlebox.com`;

  function lesson(title, theme, body, exercise) {
    return { title, minutes: 5, theme, body, exercise, done: false };
  }
  function info(kind, theme, source, probe, include, useStory, follow, example) {
    return { kind, theme, source, probe, include, useStory, follow, example };
  }

  const SWAP = 'Swap the bracket for a real moment from school, a club, a part-time job, or volunteering. Do not claim a job you have not done.';

  function build() {
    const engine = root.PrepEngine;
    if (!engine || typeof engine.create !== 'function') throw Error('PrepEngine is missing');
    const prep = engine.create({
      role: 'Retail Sales Coordinator',
      company: 'Middlebox',
      job: AD,
      url: 'https://middlebox.com',
      intake: { experience: 'Early career', stage: 'Screening', focus: 'Role skills', time: '30 minutes' },
      interviewAt: '2026-12-04'
    });
    prep.id = 'preset-zach-middlebox';
    prep.preset = ID;
    prep.interviewAt = '2026-12-04';
    prep.generatedBy = 'subscription';
    prep.generateNote = 'Written for the Middlebox Retail Sales Coordinator interview. The examples are a shape. Swap in your own stories.';
    prep.aboutYou = {
      source: 'answers',
      label: 'Early career',
      text: 'First or early interview. Recent graduate or early-career. Replace every example with something you actually did at school, in a club, in a part-time job, or while volunteering.'
    };
    prep.requirements = [
      'Build a monthly prospect list for each brand, matched to that brand’s customer',
      'Cold outreach by email, phone, and LinkedIn, then follow up toward an opening order',
      'Send samples, track them, and follow up after they arrive',
      'Schedule and lead the first call with a retail buyer',
      'Keep HubSpot accounts and opportunities up to date',
      'Learn Faire and keep each client’s profile sharp',
      'Visit local stores, and travel to US cities about four times a year',
      'Be Middlebox’s first hire in Vancouver and work directly with the founder'
    ];
    prep.course = [
      lesson('Who Middlebox sells for', 'sales',
        'Middlebox is a small agency. It helps young consumer brands get onto shelves in US specialty stores. The ad names brands like Vacation, Saltyface, Fishwife, Rocco, and Magic Molecule, and stores like Nordstrom, Bloomingdale’s, Goop, Erewhon, Ulta, Sephora, plus hundreds of indie shops.\nYou are not there to design the product. You open the door, keep the conversation moving, and help close a first order.\nThe ad says “building prospect lists, running cold outreach, tracking retail conversations, and most importantly, closing sales.”',
        'Say four sentences out loud: what Middlebox does, two brands, two stores, and that your job is the first order.'),
      lesson('A prospect list they can trust', 'organisation',
        'Each month you build a list for each client. The shops have to fit that brand’s customer. The ad names channels like grocery, wellness, and salons. The same list does not fit every brand.\nFishwife is tinned fish, so a specialty grocer is a better guess than a salon. Vacation sits in beauty, with a holiday mood, so a specialty beauty shop fits better than a hardware store. You say why the shop is on the list.\nThe ad says “researching and identifying highly qualified indie and boutique retailers”.',
        'For Vacation and for Fishwife, write five kinds of shop and one sentence on why that customer fits.'),
      lesson('Cold outreach and the follow-up', 'sales',
        'You contact buyers who have never heard of you, by email, phone, and LinkedIn. Then you follow up. A short note beats a clever one: who you are, which brand, why that shop, and one ask, such as ten minutes or a sample.\nMost people do not reply the first time. Plan the second and third note when you send the first. The goal is a qualified shop moving toward an opening order, not a pile of unanswered emails.\nThe ad says you manage follow ups and move opportunities “toward an opening order.”',
        'Write a five-line email to one boutique for a brand in the ad, then the note you would send four days later.'),
      lesson('Samples, then the next note', 'detail',
        'When a shop is a real prospect, you send a sample. You track what left, when it should arrive, and you follow up after delivery. A sample with no follow-up is just free product.\nCheck the tracking before you chase them. If it has not arrived, fix the shipment or wait. If it has arrived, ask what they thought and offer a short call.\nThe ad says “tracking samples and following up after delivery.”',
        'Write the three checks you make before a sample follow-up, and the two sentences you send the day after it arrives.'),
      lesson('Leading a first buyer call', 'communication',
        'You book the call and you lead it. You introduce the brand and you answer questions. You do not talk for ten minutes and then stop.\nA simple shape: one sentence on who you are, one sentence on the brand and who it is for, then a question about their customer and their shelf. Write down what they said. End with a next step and a date: a sample, a line sheet, or another call.\nThe ad says “Schedule and lead initial calls with retail buyers to introduce the brand and answer questions.”',
        'Say a 45-second opening for Vacation or Saltyface. Then write two questions you would ask the buyer.'),
      lesson('HubSpot, Faire, and clean notes', 'technical',
        'The team is small and remote. If a conversation is not in HubSpot, the rest of the team cannot see it. After every call you record who you spoke to, what they said, what you sent, and the next date.\nFaire is a wholesale marketplace. You learn it and you keep each client’s profile sharp: photos, words, and terms a buyer can trust. You also help the founder and the brand see the pipeline without having to ask you what you remember.\nThe ad says “Maintain accurate, up-to-date account and opportunity records in HubSpot” and “Become an expert in Faire”.',
        'List six things you would fill in HubSpot after a buyer call, and three things you would check on a Faire profile.'),
      lesson('First hire in Vancouver', 'leadership',
        'The team sits across the US. This seat starts the Vancouver chapter. You would be the first person on the ground, working with the founder, and you would help decide how the local hub works.\nIt starts month to month, with a path to full-time, at $50,000 CAD. Remote at first. In the new year they plan about three days a week from a Vancouver coworking space. Summer Fridays stay when the work is done. You visit stores near you. About four times a year you travel to cities such as New York, Los Angeles, and Miami for shows, store tours, and buyer meetings.\nThey wrote that they are open to recent graduates. Say you want the ground-floor part, and be honest about what you have not done yet.',
        'Write four sentences: why this Vancouver seat interests you, what you would learn first, and one question for the founder.'),
      lesson('Questions worth asking them', 'communication',
        'You are not expected to know retail sell-in already. A sharp question shows you would take the work seriously.\nWorth asking: What does a good first month in this seat look like? How are the brands split across the team? What does a qualified indie shop look like for a brand like Fishwife? How do you want the Vancouver hub to work once more people are here? What should I know before the first US trip?\nLeave questions about time off until you have an offer. Summer Fridays are already in the ad.',
        'Pick three questions you would actually ask. Say them slowly, and drop any question the ad already answers.')
    ];
    prep.questions = [
      'What made you want to apply for the Retail Sales Coordinator job at Middlebox, and why does it suit you now?',
      'Tell me about a time you contacted someone who did not know you, and you had to follow up.',
      'Walk me through how you would build this month’s prospect list for a brand like Fishwife or Vacation.',
      'Walk me through how you would lead a first call with a retail buyer.',
      'A sample went out to a shop and you have not heard back. What do you do next?',
      'What questions would you like to ask us about the job or the Vancouver team?',
      'Tell me about a time you kept messy information organized so someone else could use it.',
      'You may not have used HubSpot or Faire yet. How would you get up to speed in the first weeks?'
    ];
    prep.questionInfo = [
      info('motivation', 'sales', null,
        'They want a real reason tied to this seat, not a speech about sales in general.',
        ['Middlebox helps brands like Vacation and Fishwife into stores such as Erewhon and indie shops', 'You would be the first hire in Vancouver, beside the founder', 'You are early in your career and you say so', 'One real moment from your own life, in place of the example'],
        SWAP,
        'What is it about selling brands into stores, rather than any first job, that you want?',
        'Example to adapt: I would not pretend I have sold into Nordstrom. I want Middlebox because it is the first Vancouver seat and I would learn sell-in beside the founder, for brands like Vacation and Fishwife. Then I name one real moment, [a club, a class, or a part-time job], and say what I did.'),
      info('behavioural', 'sales', 'Conduct cold outreach to prospective retail partners via email, phone, and LinkedIn',
        'They want to hear that you follow up, and that you say what you yourself did.',
        ['Who you contacted and why they were a fit', 'What you wrote or said the first time', 'The follow-up, and how long you waited', 'What happened, in plain numbers if you have them'],
        SWAP,
        'What did you yourself write or say, and what happened after the first try?',
        'Example to adapt: In [a club or a part-time job] I needed a yes from people who did not know me. I made a short list, sent a three-line note, and called the ones who stayed quiet. I logged who replied. Swap in your real list, your words, and your result.'),
      info('role', 'organisation', 'Build monthly prospect lists for each client account',
        'They want the steps, and a list that changes with the brand.',
        ['You start from that brand’s customer, not from a generic store list', 'Fishwife points you to specialty grocers; Vacation points you to beauty', 'You write why each shop is on the list', 'You would ask the team which accounts are already in motion'],
        SWAP,
        'Name one kind of store you would put on the list, and why that customer fits the brand.',
        'Example to adapt: For Fishwife I would look for indie grocers and shops that already sell specialty food, not salons. I would write why each one fits, then check HubSpot so I do not chase a shop the team already knows. I have not done this for a brand yet, so I would ask for one finished list to copy the shape.'),
      info('role', 'communication', 'Schedule and lead initial calls with retail buyers',
        'They want a short opening, a question, and a next step.',
        ['Who you are and which brand you are calling for', 'One sentence on who the product is for', 'A question about their customer or their shelf', 'A next step with a date'],
        SWAP,
        'What would you say in the first minute, before you ask the buyer anything?',
        'Example to adapt: I am calling from Middlebox for [Vacation or another brand in the ad]. It is for a shopper who already buys specialty beauty, which is why I asked for this call. Then I ask what is moving on their shelf, and I stop talking. I would practise that out loud until it is under a minute.'),
      info('situational', 'detail', 'Coordinate sample send outs, including tracking samples and following up after delivery',
        'They want you to check the facts before you nudge, then ask for a reaction.',
        ['You check whether the sample arrived before you write', 'If it is stuck, you fix the shipment instead of blaming the buyer', 'If it arrived, you ask what they thought', 'You put the next step in HubSpot'],
        SWAP,
        'What would you check before you write, and what would the note say?',
        'Example to adapt: I would check the tracking first. If it has not arrived, I fix that and I do not ask them for an opinion yet. If it arrived yesterday, I send two lines: I hope the [brand] sample landed, and I ask what they thought and whether a ten-minute call this week is useful. Then I date the next step.'),
      info('closing', 'communication', null,
        'They want questions that show you would do the job, not questions the ad already answers.',
        ['What a good first month in this seat looks like', 'How the brands are split across the team', 'What a qualified indie shop looks like for a brand like Fishwife', 'How they want the Vancouver hub to work'],
        'Ask two or three of these in your own words. Drop any question you could answer by rereading the ad.',
        'Add one question you would actually want answered before you said yes.',
        'Example to adapt: What does a good first month look like for the person in Vancouver? How do you want me to use HubSpot so the US team can see the pipeline? And what should I have learned before the first trip to New York, Los Angeles, or Miami?'),
      info('behavioural', 'detail', 'Maintain accurate, up-to-date account and opportunity records in HubSpot',
        'They want a real example of keeping track of details other people relied on.',
        ['What was messy at the start', 'The system you used, even a spreadsheet or a shared note', 'What you updated, and when', 'Who used it after you'],
        SWAP,
        'What did you track, and how did another person use it?',
        'Example to adapt: In [a group project, a shift job, or a club] the notes lived in three places and people missed steps. I moved the open items into one list with an owner and a date, and I updated it the same day. The next person could see what was done without asking me. That is the habit I would bring to HubSpot.'),
      info('gap', 'learning', 'Become an expert in Faire, keeping our clients’ profiles optimized',
        'They want honesty about tools you have not used, and a real first week.',
        ['You say plainly if you have not used HubSpot or Faire', 'You learn one finished example before you invent a process', 'You pick it up by doing the work, not by waiting for a course', 'You ask who to check your first records with'],
        SWAP,
        'What would you open first, and who would you ask when you got stuck?',
        'Example to adapt: I have not used HubSpot or Faire. In the first week I would open one live account and one strong Faire profile and copy the shape, the way I learned [a tool at school or at work] by using it the same day. I would fill my first records and ask the founder to mark what I got wrong.')
    ];
    prep.quizItems = [
      {
        q: 'What is Middlebox actually hiring you to do?',
        options: ['Design the packaging for Vacation and Fishwife', 'Open doors at specialty retailers and help close a first order', 'Run the Nordstrom account with no one else involved'],
        correct: 1,
        why: 'The coordinator builds lists, does the outreach, sends samples, leads the first buyer call, and keeps the pipeline moving toward an opening order.'
      },
      {
        q: 'You are building Fishwife’s list and Vacation’s list in the same week. What is the strongest approach?',
        options: ['Use one list of famous stores for every brand', 'Start from each brand’s customer, so grocers and beauty shops are not the same list', 'Only include Nordstrom, Ulta, and Sephora'],
        correct: 1,
        why: 'The ad asks for highly qualified indie and boutique retailers that match each brand. Fishwife and Vacation do not share a customer.'
      },
      {
        q: 'A sample shows delivered and the buyer has gone quiet. What do you do?',
        options: ['Send a second sample the same day so they remember you', 'Wait until next quarter so you do not annoy them', 'Follow up, ask what they thought, and write the next step in HubSpot'],
        correct: 2,
        why: 'The job is to track the sample and follow up after delivery, then keep the opportunity current so the team can see it.'
      },
      {
        q: 'Where should the notes from a buyer call live?',
        options: ['In your head until the Friday meeting', 'In HubSpot, with what they said and a dated next step', 'In a text to a friend so you do not lose it'],
        correct: 1,
        why: 'The team is remote. HubSpot is how everyone else sees the account. A note only you can read does not help the founder or the brand.'
      },
      {
        q: 'You would be the first hire in Vancouver. Which question is worth asking them?',
        options: ['What does a good first month in this seat look like?', 'How soon can I take a long vacation?', 'Can the whole job be done from Miami?'],
        correct: 0,
        why: 'A question about the work shows you want to do the seat well. Time off can wait until you have an offer. The ad already says the hub is Vancouver.'
      }
    ];
    return prep;
  }

  function named(search) {
    const text = String(search || '').replace(/^\?/, '');
    let value = '';
    try { value = new URLSearchParams(text).get('preset') || ''; }
    catch { value = ''; }
    return value === ID ? ID : '';
  }

  /* Adds the Middlebox preparation once. A later visit with the same link keeps notes and
     practice and only makes that preparation the one that opens. Other preparations stay. */
  function apply(records, search) {
    if (named(search) !== ID) return null;
    if (!Array.isArray(records)) return null;
    let prep = records.find((item) => item && (item.preset === ID || item.id === 'preset-zach-middlebox'));
    if (!prep) {
      prep = build();
      records.unshift(prep);
      return prep;
    }
    const at = records.indexOf(prep);
    if (at > 0) {
      records.splice(at, 1);
      records.unshift(prep);
    }
    /* The interview is 4 December 2026. Correct a copy saved with the earlier date. */
    prep.interviewAt = '2026-12-04';
    return prep;
  }

  const api = { id: ID, apply, build };
  root.NextStepPreset = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
