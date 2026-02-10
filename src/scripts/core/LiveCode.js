export class LiveCodeEffect {
    constructor(element, text, speed = 30) {
        this.element = element;
        this.targetText = text;
        this.currentText = '';
        this.speed = speed;
        this.cursor = '<span style="color: #00d4ff;">|</span>';
        this.typing = false;

        // Characters for "decoding" effect
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    }

    start() {
        if (this.typing) return;
        this.typing = true;
        this.currentText = '';
        this.element.innerHTML = this.cursor;
        this.typeChar(0);
    }

    typeChar(index) {
        if (index >= this.targetText.length) {
            this.typing = false;
            this.element.innerHTML = this.targetText; // Finalize
            return;
        }

        // Randomly insert a "typo" then delete it
        if (Math.random() > 0.95 && index > 2) {
            const typo = this.chars[Math.floor(Math.random() * this.chars.length)];
            this.element.innerHTML = this.currentText + typo + this.cursor;

            setTimeout(() => {
                // Backspace
                this.element.innerHTML = this.currentText + this.cursor;
                setTimeout(() => this.typeChar(index), this.speed);
            }, this.speed * 2);
            return;
        }

        // Normal typing
        this.currentText += this.targetText[index];
        this.element.innerHTML = this.currentText + this.cursor;

        // Dynamic speed (fast bursts, slow thinking)
        let delay = this.speed;
        if (Math.random() > 0.9) delay += 100; // Pause
        if (this.targetText[index] === '.') delay += 300; // Sentence break

        setTimeout(() => {
            this.typeChar(index + 1);
        }, delay);
    }
}
