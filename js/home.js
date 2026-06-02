/* home.js — Home Page Specific Scripts */
'use strict';

/* Day-tab switching */
function initDayTabs() {
  const tabs = document.querySelectorAll('.day-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const day = tab.dataset.day;
      document.querySelectorAll('.day-timeline').forEach(t => t.style.display = 'none');
      const target = document.getElementById(`day${day}`);
      if (target) { target.style.display = 'block'; }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDayTabs();
});
