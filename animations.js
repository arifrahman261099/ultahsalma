// Additional animations and effects for birthday website

class AnimationManager {
    constructor() {
        this.animations = {};
        this.particles = [];
        this.init();
    }

    init() {
        this.createParticleSystem();
        this.createSparkleEffect();
        this.createHeartTrail();
        this.createMagicDust();
    }

    // Particle system for magical effects
    createParticleSystem() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particleCanvas';
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 50;
        `;
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        this.particleCanvas = canvas;
        this.particleCtx = ctx;

        // Handle resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Sparkle effect for special moments
    createSparkleEffect() {
        const sparkleContainer = document.createElement('div');
        sparkleContainer.id = 'sparkleContainer';
        sparkleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 60;
        `;
        document.body.appendChild(sparkleContainer);

        this.sparkleContainer = sparkleContainer;
    }

    // Heart trail effect
    createHeartTrail() {
        this.heartTrail = [];
        this.lastMouseX = 0;
        this.lastMouseY = 0;
    }

    // Magic dust effect
    createMagicDust() {
        this.magicDust = [];
    }

    // Create sparkles at specific positions
    createSparkle(x, y, color = '#ff9ff3') {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            color: ${color};
            font-size: 1.5rem;
            pointer-events: none;
            animation: sparkleAnim 1.5s ease-out forwards;
        `;

        this.sparkleContainer.appendChild(sparkle);

        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }

    // Create heart trail on mouse move
    createHeartTrail(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 1rem;
            pointer-events: none;
            z-index: 70;
            animation: heartTrailAnim 2s ease-out forwards;
        `;
        document.body.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 2000);
    }

    // Create magic dust particles
    createMagicDust(x, y) {
        for (let i = 0; i < 5; i++) {
            const dust = document.createElement('div');
            dust.className = 'magic-dust';
            dust.innerHTML = '✨';
            dust.style.cssText = `
                position: fixed;
                left: ${x + Math.random() * 20 - 10}px;
                top: ${y + Math.random() * 20 - 10}px;
                font-size: 0.8rem;
                pointer-events: none;
                z-index: 80;
                animation: magicDustAnim 3s ease-out forwards;
            `;
            document.body.appendChild(dust);

            setTimeout(() => {
                if (dust.parentNode) {
                    dust.parentNode.removeChild(dust);
                }
            }, 3000);
        }
    }

    // Create floating bubbles
    createBubbles() {
        const bubbleContainer = document.createElement('div');
        bubbleContainer.id = 'bubbleContainer';
        bubbleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 40;
        `;
        document.body.appendChild(bubbleContainer);

        setInterval(() => {
            this.createBubble(bubbleContainer);
        }, 2000);
    }

    createBubble(container) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.innerHTML = '💭';
        bubble.style.cssText = `
            position: absolute;
            left: ${Math.random() * window.innerWidth}px;
            bottom: -50px;
            font-size: ${Math.random() * 2 + 1}rem;
            opacity: 0.7;
            animation: bubbleFloat 8s linear forwards;
        `;
        container.appendChild(bubble);

        setTimeout(() => {
            if (bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
        }, 8000);
    }

    // Create rainbow trail effect
    createRainbowTrail(x, y) {
        const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'];
        colors.forEach((color, index) => {
            setTimeout(() => {
                const dot = document.createElement('div');
                dot.style.cssText = `
                    position: fixed;
                    left: ${x}px;
                    top: ${y}px;
                    width: 8px;
                    height: 8px;
                    background: ${color};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 90;
                    animation: rainbowTrailAnim 1s ease-out forwards;
                `;
                document.body.appendChild(dot);

                setTimeout(() => {
                    if (dot.parentNode) {
                        dot.parentNode.removeChild(dot);
                    }
                }, 1000);
            }, index * 100);
        });
    }

    // Create celebration effect
    createCelebration(x, y) {
        // Create multiple effects at once
        this.createSparkle(x, y, '#ff6b6b');
        this.createSparkle(x + 20, y - 20, '#feca57');
        this.createSparkle(x - 20, y + 20, '#48dbfb');
        this.createMagicDust(x, y);
        this.createRainbowTrail(x, y);
    }

    // Initialize event listeners
    initEventListeners() {
        // Mouse move for heart trail
        document.addEventListener('mousemove', (e) => {
            const distance = Math.sqrt(
                Math.pow(e.clientX - this.lastMouseX, 2) + 
                Math.pow(e.clientY - this.lastMouseY, 2)
            );

            if (distance > 30) {
                this.createHeartTrail(e.clientX, e.clientY);
                this.lastMouseX = e.clientX;
                this.lastMouseY = e.clientY;
            }
        });

        // Click for celebration effect
        document.addEventListener('click', (e) => {
            if (!e.target.classList.contains('nav-btn') && 
                !e.target.classList.contains('play-pause-btn') &&
                !e.target.classList.contains('mute-btn')) {
                this.createCelebration(e.clientX, e.clientY);
            }
        });

        // Section change effects
        document.addEventListener('sectionChange', (e) => {
            this.createCelebration(window.innerWidth / 2, window.innerHeight / 2);
        });
    }

    // Add CSS animations to document
    addAnimationsToCSS() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkleAnim {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.2) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(0) rotate(360deg);
                    opacity: 0;
                }
            }

            @keyframes heartTrailAnim {
                0% {
                    transform: scale(1) translateY(0);
                    opacity: 1;
                }
                100% {
                    transform: scale(0.5) translateY(-50px);
                    opacity: 0;
                }
            }

            @keyframes magicDustAnim {
                0% {
                    transform: scale(1) translateY(0);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.5) translateY(-20px);
                    opacity: 0.8;
                }
                100% {
                    transform: scale(0) translateY(-40px);
                    opacity: 0;
                }
            }

            @keyframes bubbleFloat {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0.7;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }

            @keyframes rainbowTrailAnim {
                0% {
                    transform: scale(1);
                    opacity: 1;
                }
                100% {
                    transform: scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Start all animations
    start() {
        this.addAnimationsToCSS();
        this.initEventListeners();
        this.createBubbles();
    }
}

// Initialize animation manager
document.addEventListener('DOMContentLoaded', function() {
    window.animationManager = new AnimationManager();
    window.animationManager.start();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationManager;
}
