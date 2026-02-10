// Bob's Logic
export function initBob() {
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const bobMessage = document.getElementById('bob-message');
    const loadingBar = document.getElementById('loading-bar');
    const bobMouth = document.querySelector('.bob-mouth');

    let progress = 5;
    let annoyanceLevel = 0;

    // 1. Frustrating Loading Bar
    const loadInterval = setInterval(() => {
        if (progress < 95) {
            // Sometimes it goes backwards
            if (Math.random() > 0.8) {
                progress -= 2;
                updateBob("Hold on, verifying paperclips...");
            } else {
                progress += Math.random() * 2;
            }
            loadingBar.style.width = `${Math.max(0, progress)}%`;
        } else {
            updateBob("Almost there... just faxing the server.");
        }
    }, 200);

    // 2. Button dodging
    submitBtn.addEventListener('mouseover', (e) => {
        annoyanceLevel++;
        if (annoyanceLevel > 3 && annoyanceLevel < 10) {
            const x = (Math.random() - 0.5) * 200;
            const y = (Math.random() - 0.5) * 100;
            submitBtn.style.transform = `translate(${x}px, ${y}px)`;
            updateBob("Are you sure you have authorization?");
        } else if (annoyanceLevel >= 10) {
            triggerCrash();
        }
    });

    submitBtn.addEventListener('click', () => {
        annoyanceLevel += 2; // Clicking makes him angrier
        if (annoyanceLevel >= 5) {
            triggerCrash();
        } else {
            updateBob("Error: Please submit in triplicate. (Try again)");
            // Move it away to force interaction
            const x = (Math.random() - 0.5) * 200;
            const y = (Math.random() - 0.5) * 100;
            submitBtn.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    cancelBtn.addEventListener('click', () => {
        updateBob("Cancellation requires Form 27B-6.");
    });

    function updateBob(text) {
        bobMessage.innerText = text;
        // Animate mouth
        bobMouth.style.height = '10px';
        setTimeout(() => { bobMouth.style.height = '4px'; }, 100);
    }

    function triggerCrash() {
        clearInterval(loadInterval);

        // Glitch effect first
        const container = document.querySelector('.bob-container');
        container.classList.add('glitch-active');
        container.classList.add('shake'); // Add shake effect

        setTimeout(() => {
            container.classList.remove('glitch-active');
            container.classList.remove('shake');

            // Create BSOD
            const bsod = document.createElement('div');
            bsod.className = 'bsod';

            bsod.innerHTML = `
      <p>A fatal exception 0E has occurred at 0028:C00068F8 in VXD VMM(01) + 000059F8.</p>
      <p>The current application will be terminated.</p>
      <br>
      <p>Press any key to continue...</p>
    `;
            document.body.appendChild(bsod);
            bsod.style.display = 'flex';

            // Wait for user input to "reboot" into Antigravity
            const handleKey = () => {
                document.removeEventListener('keydown', handleKey);
                document.removeEventListener('click', handleKey);

                // Transition with Shatter
                import('./core/ShatterEffect.js').then(({ ShatterEffect }) => {
                    const bobSection = document.querySelector('.theme-bob');
                    const effect = new ShatterEffect(bobSection);
                    effect.trigger();

                    bsod.remove();

                    // Dispatch event or callback to main
                    window.dispatchEvent(new CustomEvent('enterAntigravity'));
                });
            };

            setTimeout(() => {
                document.addEventListener('keydown', handleKey);
                document.addEventListener('click', handleKey);
            }, 1000);
        }, 1500);
    }
}
