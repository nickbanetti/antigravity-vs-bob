import { SceneManager } from './core/SceneManager.js';
import { LiveCodeEffect } from './core/LiveCode.js';

// Antigravity Logic
export function initAntigravity() {
    const panels = document.querySelectorAll('.glass-panel');
    const container = document.querySelector('.ag-container');
    const title = document.querySelector('.ag-title');
    const subtitle = document.querySelector('.ag-subtitle');

    // Initialize WebGL Scene
    const sceneManager = new SceneManager('webgl-container');

    // Observer for fade-in elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Trigger live code on visibility
                if (entry.target.contains(title) && !title.hasAttribute('data-typed')) {
                    title.setAttribute('data-typed', 'true');
                    new LiveCodeEffect(title, "ANTIGRAVITY", 50).start();
                    setTimeout(() => {
                        new LiveCodeEffect(subtitle, "Limitless Context. Agentic Execution. Infinite Possibility.", 20).start();
                    }, 1000);
                }
            }
        });
    }, { threshold: 0.1 });

    panels.forEach(panel => observer.observe(panel));

    // Panel Tilt Effect (Keep this, it's nice)
    document.addEventListener('mousemove', (e) => {
        if (container.offsetParent === null) return; // Only if visible

        panels.forEach(panel => {
            const rect = panel.getBoundingClientRect();
            // Only apply if near center of screen
            if (rect.top > 0 && rect.bottom < window.innerHeight) {
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const tiltX = (e.clientY - centerY) / 50;
                const tiltY = (centerX - e.clientX) / 50;

                panel.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            }
        });
    });
}
