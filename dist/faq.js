(() => {
  const section = document.getElementById('questions');
  if (!section) return;

  const questions = [
    {
      topic: 'Pilots',
      title: 'Who can start a pilot conversation?',
      answer: 'A lecturer, department head or academic lead can start the conversation for a coaching centre or education group. Tell us which class you teach and where students tend to get stuck.'
    },
    {
      topic: 'Pilots',
      title: 'What should we bring to the first discussion?',
      answer: 'A sample assignment and a question you want the pilot to answer are enough. For example, which steps do students find difficult after class? Leave out student names and personal details.'
    },
    {
      topic: 'Pilots',
      title: 'How long does a pilot last?',
      answer: 'We agree on the timeline with your teaching team. The class, subject and goals you choose shape how many assignments to include and when to review them.'
    },
    {
      topic: 'Classroom',
      title: 'How would students use AI during an assignment?',
      answer: 'Students try the problem first. If they get stuck, the AI can ask a question such as “What do you know about the two forces?” The student then chooses the next step and explains why.'
    },
    {
      topic: 'Classroom',
      title: 'What would a lecturer see before the next class?',
      answer: 'The proposed workflow highlights where students asked for help and how they revised their attempts. A lecturer could use that information to choose a step to revisit in class.'
    },
    {
      topic: 'Classroom',
      title: 'Can I try the interactive demo?',
      answer: 'The demo page walks you through an assignment from the lecturer’s and student’s perspectives. An interactive simulation is planned for a later release.'
    },
    {
      topic: 'Research',
      title: 'Does asking for a hint indicate AI dependence?',
      answer: 'A hint request alone tells us little about independent reasoning. One way to investigate is to give the student a similar problem later and ask them to explain their approach without help.'
    },
    {
      topic: 'Research',
      title: 'Has CogAIt been shown to improve learning?',
      answer: 'Learning outcomes still need to be tested. A pilot could examine whether students can explain a step on their own after practising it with guidance.'
    }
  ];

  section.innerHTML = `
    <div class="faq-heading">
      <h2>Common questions</h2>
      <label class="faq-search">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <circle cx="10" cy="10" r="7"></circle>
          <path d="m15 15 6 6"></path>
        </svg>
        <input type="search" aria-label="Search questions and answers" placeholder="Search questions">
      </label>
    </div>
    <div class="faq-topics" role="group" aria-label="Filter questions by topic"></div>
    <div class="faq-list"></div>
    <div class="faq-empty" hidden>
      <p>No questions match your search and topic.</p>
      <button type="button">Clear filters</button>
    </div>
    <span class="faq-status" role="status"></span>
  `;

  const search = section.querySelector('input');
  const topics = section.querySelector('.faq-topics');
  const list = section.querySelector('.faq-list');
  const empty = section.querySelector('.faq-empty');
  const status = section.querySelector('.faq-status');
  let activeTopic = 'All topics';

  const entries = questions.map(({ topic, title, answer }) => {
    const item = document.createElement('details');
    const heading = document.createElement('summary');
    const body = document.createElement('p');
    heading.textContent = title;
    body.textContent = answer;
    item.append(heading, body);
    list.append(item);
    return { item, topic, text: [topic, title, answer].join(' ').toLowerCase() };
  });

  function filterQuestions() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const { item, topic, text } of entries) {
      const matchesTopic = activeTopic === 'All topics' || activeTopic === topic;
      item.hidden = !matchesTopic || !terms.every(term => text.includes(term));
      if (!item.hidden) count++;
    }
    for (const button of topics.children) {
      button.setAttribute('aria-pressed', String(button.textContent === activeTopic));
    }
    empty.hidden = count > 0;
    status.textContent = count === 1 ? '1 question found' : count + ' questions found';
  }

  for (const topic of new Set([activeTopic, ...questions.map(question => question.topic)])) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = topic;
    button.addEventListener('click', () => {
      activeTopic = topic;
      filterQuestions();
    });
    topics.append(button);
  }
  search.addEventListener('input', filterQuestions);
  empty.querySelector('button').addEventListener('click', () => {
    search.value = '';
    activeTopic = 'All topics';
    filterQuestions();
    search.focus();
  });
  filterQuestions();
})();
