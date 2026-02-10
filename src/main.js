import { initBob } from './scripts/bob.js';
import { initAntigravity } from './scripts/antigravity.js';

console.log('Antigravity vs. Bob loaded.');

// Initialize specific era logic
initBob();

// Listen for the transition event
window.addEventListener('enterAntigravity', () => {
  const agSection = document.getElementById('section-antigravity');
  const bobSection = document.querySelector('.theme-bob');

  // Smooth transition
  agSection.classList.remove('hidden');
  // Force reflow
  void agSection.offsetWidth;
  agSection.classList.add('visible');

  // Initialize the new world
  initAntigravity();

  console.log("Welcome to Antigravity.");
});
