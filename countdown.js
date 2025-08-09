// Countdown timer for birthday

class CountdownTimer {
    constructor() {
        this.birthdayDate = new Date('2024-12-25'); // Change this to actual birthday
        this.countdownElement = null;
        this.init();
    }

    init() {
        this.createCountdownElement();
        this.startCountdown();
    }

    createCountdownElement() {
        // Create countdown overlay
        const countdownOverlay = document.createElement('div');
        countdownOverlay.id = 'countdownOverlay';
        countdownOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            transition: opacity 0.5s ease-out;
        `;

        const countdownContent = document.createElement('div');
        countdownContent.className = 'countdown-content';
        countdownContent.style.cssText = `
            text-align: center;
            color: white;
            font-family: 'Dancing Script', cursive;
        `;

        const title = document.createElement('h1');
        title.innerHTML = '🎉 Menuju Ulang Tahun Salma 🎉';
        title.style.cssText = `
            font-size: 2.5rem;
            margin-bottom: 30px;
            background: linear-gradient(45deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3);
            background-size: 400% 400%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: gradientShift 3s ease-in-out infinite;
        `;

        const countdown = document.createElement('div');
        countdown.id = 'countdown';
        countdown.style.cssText = `
            font-size: 3rem;
            font-weight: bold;
            margin: 30px 0;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        `;

        const message = document.createElement('p');
        message.innerHTML = 'Bersiaplah untuk kejutan yang istimewa! 💕';
        message.style.cssText = `
            font-size: 1.3rem;
            opacity: 0.9;
            margin-top: 20px;
        `;

        const startButton = document.createElement('button');
        startButton.innerHTML = 'Mulai Sekarang';
        startButton.style.cssText = `
            background: rgba(255, 255, 255, 0.2);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 15px 30px;
            border-radius: 25px;
            font-size: 1.2rem;
            cursor: pointer;
            margin-top: 30px;
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
        `;

        startButton.addEventListener('mouseenter', () => {
            startButton.style.background = 'rgba(255, 255, 255, 0.3)';
            startButton.style.transform = 'scale(1.05)';
        });

        startButton.addEventListener('mouseleave', () => {
            startButton.style.background = 'rgba(255, 255, 255, 0.2)';
            startButton.style.transform = 'scale(1)';
        });

        startButton.addEventListener('click', () => {
            this.hideCountdown();
        });

        // Add floating hearts
        const hearts = document.createElement('div');
        hearts.className = 'countdown-hearts';
        hearts.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            pointer-events: none;
        `;

        for (let i = 0; i < 10; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: absolute;
                font-size: 1.5rem;
                animation: floatHeart 6s ease-in-out infinite;
                animation-delay: ${i * 0.6}s;
            `;
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            hearts.appendChild(heart);
        }

        countdownContent.appendChild(title);
        countdownContent.appendChild(countdown);
        countdownContent.appendChild(message);
        countdownContent.appendChild(startButton);
        countdownOverlay.appendChild(countdownContent);
        countdownOverlay.appendChild(hearts);

        document.body.appendChild(countdownOverlay);
        this.countdownElement = countdownOverlay;
        this.countdownDisplay = countdown;
    }

    startCountdown() {
        const updateCountdown = () => {
            const now = new Date();
            const timeLeft = this.birthdayDate - now;

            if (timeLeft <= 0) {
                // Birthday has arrived!
                this.hideCountdown();
                return;
            }

            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

            this.countdownDisplay.innerHTML = `
                <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                    <div style="text-align: center;">
                        <div style="font-size: 4rem; font-weight: bold; color: #ff6b6b;">${days}</div>
                        <div style="font-size: 1rem; opacity: 0.8;">Hari</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 4rem; font-weight: bold; color: #feca57;">${hours}</div>
                        <div style="font-size: 1rem; opacity: 0.8;">Jam</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 4rem; font-weight: bold; color: #48dbfb;">${minutes}</div>
                        <div style="font-size: 1rem; opacity: 0.8;">Menit</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 4rem; font-weight: bold; color: #ff9ff3;">${seconds}</div>
                        <div style="font-size: 1rem; opacity: 0.8;">Detik</div>
                    </div>
                </div>
            `;
        };

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    hideCountdown() {
        if (this.countdownElement) {
            this.countdownElement.style.opacity = '0';
            setTimeout(() => {
                if (this.countdownElement.parentNode) {
                    this.countdownElement.parentNode.removeChild(this.countdownElement);
                }
            }, 500);
        }
    }

    // Check if it's birthday time
    isBirthdayTime() {
        const now = new Date();
        const birthday = this.birthdayDate;
        
        return now.getDate() === birthday.getDate() && 
               now.getMonth() === birthday.getMonth();
    }
}

// Add CSS for countdown animations
const countdownCSS = `
    @keyframes floatHeart {
        0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.7;
        }
        50% { 
            transform: translateY(-20px) rotate(180deg); 
            opacity: 1;
        }
    }

    @keyframes gradientShift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
    }
`;

// Add CSS to document
const style = document.createElement('style');
style.textContent = countdownCSS;
document.head.appendChild(style);

// Initialize countdown if birthday hasn't arrived
document.addEventListener('DOMContentLoaded', function() {
    const countdown = new CountdownTimer();
    
    // If it's not birthday time, show countdown
    if (!countdown.isBirthdayTime()) {
        // Countdown will be shown automatically
    } else {
        // Hide countdown immediately if it's birthday
        countdown.hideCountdown();
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CountdownTimer;
}
