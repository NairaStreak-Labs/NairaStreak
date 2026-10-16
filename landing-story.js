/* Public illustration only. Never reads/writes account data or legacy storage. */
(function (root, factory) {
  const calc = typeof module === 'object' && module.exports ? require('./calculations.js') : root.NairaStreakCalc;
  const api = factory(calc);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.NairaStreakStory = api; api.mount(); }
})(typeof self !== 'undefined' ? self : this, function (calc) {
  'use strict';
  const example = Object.freeze({ target: 70000, duration: 70, daysSaved: 7, start: calc.dateKey() });
  function snapshot(day = 0) {
    const count = Math.max(0, Math.min(example.daysSaved, Math.floor(Number(day) || 0)));
    const deadline = calc.addDays(example.start, example.duration);
    const daily = calc.calculateDailyContribution(example.target, deadline, 0, example.start);
    const saved = calc.sumAmounts(Array.from({length: count}, () => ({amount: daily})));
    const from = calc.addDays(example.start, count);
    const progress = calc.calculateProgress(saved, example.target);
    return {daysSaved: count, target: example.target, duration: example.duration, saved, remaining: progress.remaining,
      days: calc.calculateDaysRemaining(deadline, from), percent: progress.percent,
      pace: calc.calculateDailyContribution(example.target, deadline, saved, from),
      weekly: calc.calculateWeeklyContribution(example.target, deadline, saved, from),
      monthly: calc.calculateMonthlyEquivalent(example.target, deadline, saved, from)};
  }
  let frame = 0, mounted = false;
  function refresh() {
    if (!mounted || frame) return;
    frame = requestAnimationFrame(update);
  }
  function update() {
    frame = 0;
    const landing = document.getElementById('landingView');
    if (!landing || landing.classList.contains('hidden')) return;
    const arc = landing.querySelector('.story-arc');
    const rect = arc.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight * .65)));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = reduced ? example.daysSaved : Math.min(7, Math.floor(progress * 8));
    landing.querySelectorAll('.vault-window').forEach((window, index) => window.classList.toggle('is-lit', index < count));
    landing.querySelectorAll('[data-lit-count]').forEach(node => { node.textContent = String(count); });
    landing.querySelectorAll('.story-step').forEach((step, index) => step.classList.toggle('is-active', progress >= index / 4));
    if (!CSS.supports('animation-timeline', 'view()')) arc.style.setProperty('--story-progress', String(progress));
    const bar = document.getElementById('scrollProgressLine');
    bar.style.transform = `scaleX(${reduced ? 1 : progress})`;
  }
  function mount() {
    const init = () => {
      mounted = true;
      document.querySelectorAll('#landingView [data-example]').forEach(node => {
        const value = snapshot(Number(node.dataset.exampleDay) || 0)[node.dataset.example];
        node.textContent = node.dataset.example === 'percent' ? `${value}%` :
          ['days', 'duration', 'daysSaved'].includes(node.dataset.example) ? String(value) : calc.formatNaira(value);
      });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(refresh, {threshold: [0, .2, .4, .6, .8, 1]});
        document.querySelectorAll('.story-step, .story-intro, .story-trust').forEach(node => observer.observe(node));
      }
      matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', refresh);
      window.addEventListener('resize', refresh, {passive: true});
      window.addEventListener('hashchange', refresh);
      refresh();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
    else init();
  }
  return {example, snapshot, mount, refresh};
});
