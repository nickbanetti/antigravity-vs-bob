// CSS Grid Shatter Effect
export class ShatterEffect {
    constructor(element) {
        this.element = element;
    }

    async trigger() {
        // 1. Freeze the element visually
        const rect = this.element.getBoundingClientRect();

        // 2. Create shards
        const shardsContainer = document.createElement('div');
        shardsContainer.style.position = 'fixed';
        shardsContainer.style.top = rect.top + 'px';
        shardsContainer.style.left = rect.left + 'px';
        shardsContainer.style.width = rect.width + 'px';
        shardsContainer.style.height = rect.height + 'px';
        shardsContainer.style.zIndex = '9999';
        shardsContainer.style.pointerEvents = 'none';
        document.body.appendChild(shardsContainer);

        // Simple grid shatter
        const cols = 10;
        const rows = 10;
        const width = rect.width / cols;
        const height = rect.height / rows;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const shard = document.createElement('div');
                shard.style.position = 'absolute';
                shard.style.top = (r * height) + 'px';
                shard.style.left = (c * width) + 'px';
                shard.style.width = width + 'px';
                shard.style.height = height + 'px';
                shard.style.backgroundColor = '#000080'; // Bob Blue
                shard.style.border = '1px solid #FFF';
                shard.style.boxSizing = 'border-box';

                // Random velocities
                const vx = (Math.random() - 0.5) * 500;
                const vy = (Math.random() - 0.5) * 500;
                const rot = (Math.random() - 0.5) * 720;

                shard.style.transition = 'all 1.5s cubic-bezier(0.1, 0.7, 1.0, 0.1)';

                shardsContainer.appendChild(shard);

                // Trigger anim
                setTimeout(() => {
                    shard.style.transform = `translate(${vx}px, ${vy}px) rotate(${rot}deg) scale(0)`;
                    shard.style.opacity = '0';
                }, 10);
            }
        }

        // Hide original
        this.element.style.opacity = 0;

        // Cleanup
        setTimeout(() => {
            shardsContainer.remove();
            this.element.style.display = 'none';
        }, 1500);
    }
}
