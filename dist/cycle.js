(() => {
  const root = document.getElementById('cycle');
  if (!root || root.childElementCount) return;

  // One ideal trajectory, x = 240 + 202u, y = 84 + 152u², for -1 ≤ u ≤ 1.
  const arc = 'M38 236 Q240 -68 442 236';
  const arrow = (x, y, dx, dy, tone = 'ink') =>
    `<path class="cy-${tone}" d="M${x} ${y}l${dx} ${dy}" stroke-width="3.5"
      stroke-linecap="round" marker-end="url(#cy-${tone})"/>`;
  const ball = (x, y, size = 11) =>
    `<circle cx="${x}" cy="${y}" r="${size + 5}" fill="#5b44db" opacity=".11"/>
     <circle cx="${x}" cy="${y}" r="${size}" stroke="white" stroke-width="2" fill="url(#cy-ball)"/>`;
  const note = (x, y, text) => `<text x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
  const stages = [
    {
      tab: 'Assignment', short: 'Assign', role: 'Lecturer',
      title: 'Does the ball stop at the top?',
      copy: 'A lecturer sketches a ball thrown forward and upward. Ignoring air resistance, what happens to its speed at the highest point? Each student explains their prediction.',
      alt: 'A ball leaves the ground at an angle and follows a curved path to the right. The highest point is marked.',
      marks: `${note(240, 52, 'Highest point')}${ball(240, 84, 7)}
        ${arrow(38, 236, 45, -67.72)}${ball(38, 236)}`
    },
    {
      tab: 'Attempt', short: 'Try', role: 'Student',
      title: '“It stops before it falls.”',
      copy: 'The student explains that the ball has finished rising and hasn’t started falling. Their answer accounts for its height. What about the distance it travels across the field?',
      alt: 'A question mark at the peak of the arc highlights the student’s prediction that the ball stops.',
      marks: `${note(240, 49, 'Speed = 0?')}${ball(240, 84)}
        <path d="M240 102V236" stroke="#897acc" stroke-dasharray="5 6" stroke-width="2"/>`
    },
    {
      tab: 'AI guidance', short: 'Guide', role: 'AI prompt',
      title: '“Which way does gravity pull?”',
      copy: 'CogAIt asks the student to consider each direction separately. If gravity pulls straight down, what force would slow the ball’s forward motion?',
      alt: 'An arrow points vertically down from the highest point, showing the direction of gravity.',
      marks: `${arrow(240, 84, 0, 84, 'warm')}${ball(240, 84)}${note(240, 200, 'Gravity')}`
    },
    {
      tab: 'Insights', short: 'Review', role: 'Student reflection',
      title: '“Only the upward motion stops.”',
      copy: 'The student revises their answer. At the top, vertical speed is zero and horizontal speed is unchanged. The lecturer can see which part of the explanation changed after the prompt.',
      alt: 'At the peak, the ball has zero vertical speed and continues moving horizontally to the right.',
      marks: `${note(294, 50, 'Forward speed')}${arrow(240, 84, 84, 0)}${ball(240, 84)}
        ${note(240, 167, 'Vertical speed = 0')}`
    },
    {
      tab: 'Follow-up', short: 'Revisit', role: 'Lecturer',
      title: 'Can they explain it unaided?',
      copy: 'In the next lesson, the lecturer asks the class to draw the forward velocity before, at and after the peak. Equal arrows show constant horizontal speed. Students explain why in their own words.',
      alt: 'Three horizontal arrows of equal length on the rising, highest and falling parts of the arc illustrate constant horizontal speed.',
      marks: `${[139, 240, 341].map(x => {
        const y = x === 240 ? 84 : 122;
        return arrow(x, y, 64, 0) + ball(x, y, 9);
      }).join('')}${note(240, 193, 'Same forward speed')}`
    }
  ];
  const chevron = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  root.innerHTML = `
    <div class="cy-tabs" role="tablist" aria-label="Classroom cycle">
      ${stages.map((s, i) => `<button type="button" role="tab" id="cy-tab-${i}" aria-label="${i + 1}. ${s.tab}" aria-controls="cy-panel-${i}">
        <span class="cy-num">${i + 1}</span><span class="cy-long">${s.tab}</span><span class="cy-short">${s.short}</span>
      </button>`).join('')}
    </div>
    <div class="cy-body">
      <div class="cy-content">
        <div class="cy-panels">
          ${stages.map((s, i) => `<div id="cy-panel-${i}" role="tabpanel" aria-labelledby="cy-tab-${i}" tabindex="0">
            <div class="cy-role">${s.role}</div><h3>${s.title}</h3><p>${s.copy}</p>
          </div>`).join('')}
        </div>
      </div>
      <div class="cy-figure">
        <span>Illustrative example</span>
        <svg viewBox="0 0 480 276" role="img" focusable="false">
          <defs>
            <pattern id="cy-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="12" r="1.3" fill="#c9c2ed"/>
            </pattern>
            <radialGradient id="cy-ball" cx=".3" cy=".2" r=".9">
              <stop stop-color="#a193ff"/><stop offset=".6" stop-color="#6046ea"/><stop offset="1" stop-color="#3922ad"/>
            </radialGradient>
            ${['ink','warm'].map(tone => `<marker id="cy-${tone}" orient="auto" markerUnits="userSpaceOnUse" refX="11" refY="6" markerWidth="12" markerHeight="12"><path class="cy-${tone}" d="M1 1L11 6L1 11" fill="none" stroke-linejoin="round" stroke-width="3"/></marker>`).join('')}
          </defs>
          <rect width="480" height="276" fill="url(#cy-grid)"/>
          <path d="M20 236H460" stroke="#b0a7da" stroke-width="2"/>
          <path d="${arc}" fill="none" stroke="#a39ad9" stroke-width="2.5" stroke-dasharray="6 6"/>
          <path class="cy-flight" d="${arc}" fill="none" stroke="#5b44db" pathLength="1" stroke-width="3.5" stroke-linecap="round"/>
          <g class="cy-marks"></g>
        </svg>
      </div>
      <div class="cy-nav">
        <button class="cy-prev" type="button" aria-label="Previous step">${chevron}</button>
        <span class="cy-progress" aria-live="polite" aria-atomic="true"></span>
        <button class="cy-next" type="button"><span></span>${chevron}</button>
      </div>
    </div>`;
  const tabs = [...root.querySelectorAll('[role=tab]')];
  const panels = root.querySelectorAll('[role=tabpanel]');
  const prev = root.querySelector('.cy-prev');
  const next = root.querySelector('.cy-next');
  const figure = root.querySelector('.cy-figure svg');
  let current = 0;
  function show(index) {
    current = index;
    tabs.forEach((tab, i) => {
      tab.tabIndex = index === i ? 0 : -1;
      tab.setAttribute('aria-selected', String(index === i));
      panels[i].setAttribute('aria-hidden', String(index !== i));
    });
    const stage = stages[index];
    figure.setAttribute('aria-label', stage.alt);
    figure.querySelector('.cy-marks').innerHTML = `<g>${stage.marks}</g>`;
    figure.querySelector('.cy-flight').style.strokeDashoffset = [0.76, 0.5, 0.5, 0.36, 0][index];
    root.querySelector('.cy-progress').innerHTML = `${index + 1} / ${stages.length}<span class="cy-sr"> ${stage.tab}. ${stage.title}</span>`;
    prev.setAttribute('aria-disabled', String(index === 0));
    next.querySelector('span').textContent = index === stages.length - 1 ? 'Start over' : 'Next step';
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', e => {
      const target = {ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1}[e.key];
      if (!Number.isInteger(target)) return;
      e.preventDefault();
      show(target);
      tabs[target].focus();
    });
  });
  prev.addEventListener('click', () => { if (current > 0) show(current - 1); });
  next.addEventListener('click', () => show((current + 1) % stages.length));
  show(0);
})();
