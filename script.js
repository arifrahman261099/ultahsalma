// Global variables
let currentSection = 0;
let isPlaying = false;
let autoPlayInterval;
const sections = document.querySelectorAll('.video-section');
const totalSections = sections.length;

// DOM elements
const loadingScreen = document.getElementById('loading');
const videoContainer = document.getElementById('video-container');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.querySelector('.progress');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Try to start music immediately when DOM loads
    if (window.soundManager && window.CONFIG.features.enableMusic) {
        window.soundManager.startBackgroundMusic();
    }
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            videoContainer.style.display = 'block';
            
            // Auto-start background music immediately
            if (window.soundManager && window.CONFIG.features.enableMusic) {
                // Try to start music immediately without user interaction
                window.soundManager.startBackgroundMusic();
                
                // Also try multiple times to ensure it starts
                setTimeout(() => {
                    window.soundManager.startBackgroundMusic();
                }, 100);
                
                setTimeout(() => {
                    window.soundManager.startBackgroundMusic();
                }, 500);
                
                setTimeout(() => {
                    window.soundManager.startBackgroundMusic();
                }, 1000);
            }
            
            // Auto-start will now be triggered after love letter is opened
            // startAutoPlay() is called from index.html after letter interaction
        }, 500);
    }, 2000);

    // Add event listeners (but hide navigation buttons for auto mode)
    prevBtn.addEventListener('click', previousSection);
    nextBtn.addEventListener('click', nextSection);
    playPauseBtn.addEventListener('click', togglePlayPause);
    
    // Hide navigation buttons for automatic mode
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    playPauseBtn.style.display = 'none';
    
    // Keyboard navigation (disabled for auto mode)
    // document.addEventListener('keydown', handleKeyboard);
    
    // Touch/swipe support for mobile (disabled for auto mode)
    // let touchStartX = 0;
    // let touchEndX = 0;
    
    // document.addEventListener('touchstart', e => {
    //     touchStartX = e.changedTouches[0].screenX;
    // });
    
    // document.addEventListener('touchend', e => {
    //     touchEndX = e.changedTouches[0].screenX;
    //     handleSwipe();
    // });
    
    // Initialize first section
    updateSection();
    updateProgress();
    
    // Auto-start music without user interaction
    let musicStarted = false;
    
    // Try to start music immediately
    if (window.soundManager && window.CONFIG.features.enableMusic) {
        window.soundManager.startBackgroundMusic();
        musicStarted = true;
    }
    
    // Multiple attempts to ensure music starts
    const startMusicAttempts = [100, 500, 1000, 2000, 3000];
    startMusicAttempts.forEach(delay => {
        setTimeout(() => {
            if (window.soundManager && window.CONFIG.features.enableMusic) {
                window.soundManager.startBackgroundMusic();
                musicStarted = true;
            }
        }, delay);
    });
    
    // Also try on any user interaction as fallback
    const startMusicOnInteraction = () => {
        if (!musicStarted && window.soundManager && window.CONFIG.features.enableMusic) {
            window.soundManager.startBackgroundMusic();
            musicStarted = true;
        }
    };
    
    document.addEventListener('click', startMusicOnInteraction);
    document.addEventListener('keydown', startMusicOnInteraction);
    document.addEventListener('touchstart', startMusicOnInteraction);
    document.addEventListener('mousedown', startMusicOnInteraction);
});

// Navigation functions
function nextSection() {
    if (currentSection < totalSections - 1) {
        currentSection++;
        updateSection();
        updateProgress();
    }
}

function previousSection() {
    if (currentSection > 0) {
        currentSection--;
        updateSection();
        updateProgress();
    }
}

function updateSection() {
    sections.forEach((section, index) => {
        section.classList.remove('active', 'prev');
        
        if (index === currentSection) {
            section.classList.add('active');
            // Add smooth fade-in effect
            section.style.opacity = '0';
            setTimeout(() => {
                section.style.opacity = '1';
            }, 100);
        } else if (index < currentSection) {
            section.classList.add('prev');
        }
    });
    
    // Update progress bar smoothly
    updateProgress();
    
    // Add special effects for current section
    addSpecialEffects();
}

function updateProgress() {
    const progress = ((currentSection + 1) / totalSections) * 100;
    progressBar.style.transition = 'width 0.8s ease-in-out';
    progressBar.style.width = progress + '%';
}

// Play/Pause functionality
function togglePlayPause() {
    if (isPlaying) {
        pauseAutoPlay();
    } else {
        startAutoPlay();
    }
}

function startAutoPlay() {
    isPlaying = true;
    
    // Update play/pause button visual state
    const playIcon = playPauseBtn.querySelector('i');
    if (playIcon) {
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-pause');
    }
    
    // Auto-advance sections with smooth transitions
    autoPlayInterval = setInterval(() => {
        if (currentSection < totalSections - 1) {
            nextSection();
        } else {
            // Loop back to first section for continuous playback
            currentSection = 0;
            updateSection();
            updateProgress();
        }
    }, 6000); // Change section every 6 seconds for better viewing experience
}

// Make functions globally accessible
window.startAutoPlay = startAutoPlay;

// Function to initialize website when called from love letter
window.initializeWebsite = function() {
    // Ensure all sections are properly set up
    updateSection();
    updateProgress();
    
    // Add special effects for the first section
    setTimeout(() => {
        addSpecialEffects();
    }, 500);
};

function pauseAutoPlay() {
    isPlaying = false;
    clearInterval(autoPlayInterval);
}

// Keyboard navigation
function handleKeyboard(e) {
    switch(e.key) {
        case 'ArrowLeft':
            previousSection();
            break;
        case 'ArrowRight':
            nextSection();
            break;
        case ' ':
            e.preventDefault();
            togglePlayPause();
            break;
    }
}

// Touch/swipe navigation
function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next section
            nextSection();
        } else {
            // Swipe right - previous section
            previousSection();
        }
    }
}

// Special effects for each section
function addSpecialEffects() {
    // Add floating hearts animation for section 1
    if (currentSection === 0) {
        createFloatingHearts();
    }
    
    // Add transformation animation for section 2
    if (currentSection === 1) {
        animateTransformation();
    }
    
    // Add photo slide animations for sections 3-8 (photo sections)
    if (currentSection >= 2 && currentSection <= 7) {
        animatePhotoSlide();
    }
    
    // Add love message effects for section 9
    if (currentSection === 8) {
        animateLoveMessage();
    }
    
    // Add balloon and confetti effects for section 10
    if (currentSection === 9) {
        animateBalloons();
        createConfetti();
    }
}

function createFloatingHearts() {
    const hearts = document.querySelectorAll('.floating-hearts i');
    hearts.forEach((heart, index) => {
        heart.style.animationDelay = (index * 2) + 's';
    });
}

function animateTransformation() {
    const transformationContent = document.querySelector('.transformation-content');
    const sparkles = document.querySelectorAll('.sparkles i');
    
    if (transformationContent) {
        transformationContent.style.animation = 'fadeInUp 1s ease-out';
    }
    
    // Animate sparkles
    sparkles.forEach((sparkle, index) => {
        sparkle.style.animationDelay = (index * 0.4) + 's';
    });
}

function animatePhotoSlide() {
    const photoContainer = document.querySelector(`#section${currentSection + 1} .large-photo-container`);
    const photoInfo = document.querySelector(`#section${currentSection + 1} .photo-info`);
    
    if (photoContainer) {
        photoContainer.style.animation = 'fadeInScale 1s ease-out';
        photoContainer.style.transform = 'scale(0.8)';
        setTimeout(() => {
            photoContainer.style.transform = 'scale(1)';
        }, 100);
    }
    
    if (photoInfo) {
        photoInfo.style.animation = 'fadeInUp 1s ease-out 0.3s';
        photoInfo.style.animationFillMode = 'both';
    }
}

function animateLoveMessage() {
    const messageBox = document.querySelector('.message-box');
    if (messageBox) {
        messageBox.style.animation = 'fadeInUp 1s ease-out';
    }
}

function animateBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        balloon.style.animationDelay = (index * 0.5) + 's';
    });
}

function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    if (confettiContainer) {
        // Create additional confetti pieces
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 4 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
            confettiContainer.appendChild(confetti);
        }
    }
}

// Add smooth scrolling and additional effects
function addSmoothEffects() {
    // Add subtle parallax effect to background
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.005;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.005;
        
        document.body.style.backgroundPosition = `${moveX}px ${moveY}px`;
    });
}

// Removed createRippleEffect function for cleaner auto mode

// Initialize special effects
document.addEventListener('DOMContentLoaded', function() {
    addSpecialEffects();
    addSmoothEffects();
    
    // Add section change listener
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                if (mutation.target.classList.contains('active')) {
                    addSpecialEffects();
                }
            }
        });
    });
    
    sections.forEach(section => {
        observer.observe(section, { attributes: true });
    });
});

// Add music background (optional)
function addBackgroundMusic() {
    // You can add background music here
    // const audio = new Audio('path/to/music.mp3');
    // audio.loop = true;
    // audio.volume = 0.3;
    // audio.play();
}

// Add fullscreen support
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// Add this to keyboard handler
document.addEventListener('keydown', function(e) {
    if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
    }
});

// Performance optimization
function optimizePerformance() {
    // Reduce animations on low-end devices
    if (navigator.hardwareConcurrency < 4) {
        document.body.style.setProperty('--animation-duration', '0.5s');
    }
    
    // Pause animations when tab is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            pauseAutoPlay();
        }
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizePerformance);
