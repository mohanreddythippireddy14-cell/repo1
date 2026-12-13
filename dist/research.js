(() => {
  const lab = document.getElementById('research-lab');
  if (!lab) return;

  const topics = [
    {
      label: 'Socratic learning',
      question: 'What changes when AI asks a question?',
      description: 'A Socratic prompt asks the student to explain a step. Compare two ways AI could respond to the same question.',
      options: [
        {
          label: 'Guiding question',
          speaker: 'AI asks',
          quote: 'Gravity pulls straight down. Which part of the ball’s motion does that change?',
          note: 'The student still has to explain why the ball keeps moving sideways when it stops rising.',
          reveal: false
        },
        {
          label: 'Direct answer',
          speaker: 'AI explains',
          quote: 'At the top, the vertical speed is zero. The horizontal speed stays the same because gravity acts straight down.',
          note: 'The explanation comes from AI. A lecturer could then ask the student to draw the velocity and explain its direction.',
          reveal: true
        }
      ]
    },
    {
      label: 'AI dependency',
      question: 'What can a student explain on their own?',
      description: 'The same correct answer can follow different kinds of help. Compare the reasoning a lecturer can see in each case.',
      options: [
        {
          label: 'With a hint',
          speaker: 'After AI suggests separating the two directions',
          quote: 'The ball is still moving to the right.',
          note: 'This shows what the student can answer with a hint. One use of a hint cannot establish dependence on AI.',
          reveal: true
        },
        {
          label: 'Without a hint',
          speaker: 'Student tackling a new throw unaided',
          quote: 'It’s still moving sideways. Gravity only changes the vertical part of its motion.',
          note: 'The student supplies a reason independently. A lecturer could check whether that reasoning holds across different problems over time.',
          reveal: false
        }
      ]
    },
    {
      label: 'Cognitive measurement',
      question: 'What could count as evidence of reasoning?',
      description: 'These are proposed signals for a lecturer to review. Their value would need to be tested before using them to assess students.',
      options: [
        {
          label: 'Explanation',
          speaker: 'Reasoning in words',
          quote: 'Gravity acts downward, so there’s no horizontal force to slow the ball.',
          note: 'Look for a link between force and motion. A memorised sentence could look the same. Would two lecturers agree on what the explanation shows?',
          reveal: true
        },
        {
          label: 'Transfer',
          speaker: 'Using the idea in a different situation',
          quote: 'If the ball is thrown to the left instead, it will still be moving left at the top. Gravity only acts downward.',
          note: 'Transfer means applying an idea to a new problem. A familiar example can be misleading. Can the student explain an unfamiliar case later, without a hint?',
          reveal: true,
          reverse: true
        }
      ]
    }
  ];

  lab.innerHTML = `
    <div class="lab-topics" role="group" aria-label="Research topic"></div>
    <div class="lab-columns">
      <figure>
        <figcaption>
          <span class="lab-label">Illustrative physics example</span>
          <span class="lab-prompt"></span>
        </figcaption>
        <svg viewBox="0 0 380 220" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="lab-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="8" cy="8" r="1" fill="#d6d0ef"/>
            </pattern>
          </defs>
          <rect width="380" height="220" fill="url(#lab-dots)"/>
          <g fill="none" stroke-linecap="round">
            <path d="M15 201H365" stroke="#b3aed9"/>
            <g class="lab-arc">
              <path d="M22 198Q106 54 190 54" stroke="#5b44db" stroke-width="2.5"/>
              <path d="M190 54Q274 54 358 198" stroke="#8979df" stroke-width="2.5" stroke-dasharray="6 7"/>
            </g>
            <path d="M190 54V140m-6-8 6 8 6-8" stroke="#101932" stroke-width="2.5"/>
          </g>
          <text x="203" y="122" font-size="15" fill="#101932">Gravity</text>
          <g class="lab-vector">
            <path d="M190 54H315l-9-6m9 6-9 6" stroke="#5b44db" stroke-width="3" fill="none" stroke-linecap="round"/>
            <text x="184" y="32" font-size="15" fill="#4832bc">Horizontal velocity</text>
          </g>
          <circle cx="190" cy="54" r="17" fill="#5b44db" opacity=".14"/>
          <circle cx="190" cy="54" r="9" fill="#5b44db"/>
        </svg>
        <p>Assume gravity acts straight down and there is no air resistance.</p>
      </figure>
      <div class="lab-explainer">
        <h2></h2>
        <p class="lab-description"></p>
        <div class="lab-options" role="group" aria-label="Compare examples"></div>
        <div class="lab-example" aria-live="polite" aria-atomic="true">
          <span class="lab-label"></span>
          <blockquote></blockquote>
          <p></p>
        </div>
      </div>
    </div>`;

  const topicGroup = lab.querySelector('.lab-topics');
  const optionGroup = lab.querySelector('.lab-options');
  const example = lab.querySelector('.lab-example');
  const vector = lab.querySelector('.lab-vector');
  const arc = lab.querySelector('.lab-arc');
  const prompt = lab.querySelector('.lab-prompt');

  function setSelected(group, selected) {
    Array.from(group.children).forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === selected));
    });
  }

  function addChoices(group, choices, onSelect) {
    group.replaceChildren();
    choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.label;
      button.addEventListener('click', () => onSelect(index));
      group.append(button);
    });
    onSelect(0);
  }

  addChoices(topicGroup, topics, topicIndex => {
    const topic = topics[topicIndex];
    setSelected(topicGroup, topicIndex);
    lab.querySelector('h2').textContent = topic.question;
    lab.querySelector('.lab-description').textContent = topic.description;
    addChoices(optionGroup, topic.options, optionIndex => {
      const option = topic.options[optionIndex];
      setSelected(optionGroup, optionIndex);
      const direction = option.reverse ? 'left' : 'right';
      prompt.textContent = 'A ball is thrown up and to the ' + direction + '. Does it stop at the top?';
      const transform = option.reverse ? 'translate(380 0) scale(-1 1)' : 'scale(1)';
      arc.setAttribute('transform', transform);
      vector.querySelector('path').setAttribute('transform', transform);
      vector.querySelector('text').setAttribute('x', option.reverse ? '49' : '184');
      vector.style.opacity = option.reveal ? '1' : '0';
      example.querySelector('.lab-label').textContent = option.speaker;
      example.querySelector('blockquote').textContent = '“' + option.quote + '”';
      example.querySelector('p').textContent = option.note;
    });
  });
})();
