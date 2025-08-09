// Sound effects and music management for birthday website

class SoundManager {
    constructor() {
        this.sounds = {};
        this.isMuted = false;
        this.volume = 0.3;
        this.init();
    }

    init() {
        // Create audio context for better sound management
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Initialize sounds
        this.loadSounds();
        
        // Add mute button to UI
        this.createMuteButton();
    }

    loadSounds() {
        // Background music (optional)
        if (window.CONFIG && window.CONFIG.features.enableMusic) {
            this.loadBackgroundMusic();
        }
        
        // Sound effects
        this.createSoundEffects();
    }

    loadBackgroundMusic() {
        const musicConfig = window.CONFIG.music;
        if (musicConfig && musicConfig.file) {
            // Use the audio element from HTML instead of creating new Audio object
            const audio = document.getElementById('backgroundMusic');
            if (audio) {
                audio.volume = musicConfig.volume || 0.3;
                audio.loop = musicConfig.loop !== false; // Default to true
                
                // Add event listeners for better control
                audio.addEventListener('canplaythrough', () => {
                    console.log('Music loaded and ready to play');
                    // Try to autoplay when ready
                    if (musicConfig.autoPlay) {
                        this.attemptAutoPlay();
                    }
                });
                
                audio.addEventListener('error', (e) => {
                    console.error('Error loading music:', e);
                    // Fallback to generated music if file fails
                    this.createGeneratedMusic();
                });

                audio.addEventListener('play', () => {
                    console.log('Background music started playing');
                    this.updatePlayPauseButton(true);
                });

                audio.addEventListener('pause', () => {
                    console.log('Background music paused');
                    this.updatePlayPauseButton(false);
                });
                
                this.sounds.backgroundMusic = audio;
                
                // Don't autoplay immediately, wait for user to open the letter
                // Music will be started when love letter is opened
            } else {
                console.error('Background music audio element not found');
                // Fallback to generated music
                this.createGeneratedMusic();
            }
        } else {
            // Create generated background music using Web Audio API
            this.createGeneratedMusic();
        }
    }

    createSoundEffects() {
        // Create simple sound effects using Web Audio API
        this.createHeartbeatSound();
        this.createConfettiSound();
        this.createBalloonPopSound();
        this.createTransitionSound();
    }

    createHeartbeatSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(120, this.audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.3);
        
        this.sounds.heartbeat = { oscillator, gainNode };
    }

    createConfettiSound() {
        // Create confetti sound using noise
        const bufferSize = this.audioContext.sampleRate * 0.5; // 0.5 seconds
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        this.sounds.confetti = buffer;
    }

    createBalloonPopSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.1);
        oscillator.type = 'sawtooth';
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        this.sounds.balloonPop = { oscillator, gainNode };
    }

    createTransitionSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        oscillator.frequency.linearRampToValueAtTime(400, this.audioContext.currentTime + 0.2);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.2);
        
        this.sounds.transition = { oscillator, gainNode };
    }

    createGeneratedMusic() {
        const musicConfig = window.CONFIG.music;
        const volume = musicConfig.volume || 0.3;
        
        // Create a birthday-themed melody (simplified "Happy Birthday" tune)
        const melody = [
            { note: 262, duration: 0.8 }, // C4
            { note: 262, duration: 0.4 }, // C4
            { note: 294, duration: 0.8 }, // D4
            { note: 262, duration: 0.8 }, // C4
            { note: 349, duration: 0.8 }, // F4
            { note: 330, duration: 1.2 }, // E4
            
            { note: 262, duration: 0.8 }, // C4
            { note: 262, duration: 0.4 }, // C4
            { note: 294, duration: 0.8 }, // D4
            { note: 262, duration: 0.8 }, // C4
            { note: 392, duration: 0.8 }, // G4
            { note: 349, duration: 1.2 }, // F4
            
            { note: 262, duration: 0.8 }, // C4
            { note: 262, duration: 0.4 }, // C4
            { note: 523, duration: 0.8 }, // C5
            { note: 440, duration: 0.8 }, // A4
            { note: 349, duration: 0.8 }, // F4
            { note: 330, duration: 0.8 }, // E4
            { note: 294, duration: 1.2 }, // D4
            
            { note: 466, duration: 0.8 }, // A#4
            { note: 466, duration: 0.4 }, // A#4
            { note: 440, duration: 0.8 }, // A4
            { note: 349, duration: 0.8 }, // F4
            { note: 392, duration: 0.8 }, // G4
            { note: 349, duration: 1.2 }  // F4
        ];
        
        this.sounds.backgroundMusic = {
            melody: melody,
            volume: volume,
            isPlaying: false,
            currentTime: 0,
            startTime: 0
        };
    }

    playSound(soundName) {
        if (this.isMuted) return;
        
        switch(soundName) {
            case 'heartbeat':
                this.playHeartbeat();
                break;
            case 'confetti':
                this.playConfetti();
                break;
            case 'balloonPop':
                this.playBalloonPop();
                break;
            case 'transition':
                this.playTransition();
                break;
            case 'backgroundMusic':
                this.playBackgroundMusic();
                break;
        }
    }

    playHeartbeat() {
        if (this.sounds.heartbeat) {
            const { oscillator, gainNode } = this.sounds.heartbeat;
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.3);
        }
    }

    playConfetti() {
        if (this.sounds.confetti) {
            const source = this.audioContext.createBufferSource();
            const gainNode = this.audioContext.createGain();
            
            source.buffer = this.sounds.confetti;
            source.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
            
            source.start();
        }
    }

    playBalloonPop() {
        if (this.sounds.balloonPop) {
            const { oscillator, gainNode } = this.sounds.balloonPop;
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.1);
        }
    }

    playTransition() {
        if (this.sounds.transition) {
            const { oscillator, gainNode } = this.sounds.transition;
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.2);
        }
    }

    attemptAutoPlay() {
        if (this.sounds.backgroundMusic && !this.isMuted) {
            if (this.sounds.backgroundMusic.melody) {
                // Play generated music
                this.playGeneratedMusic();
            } else {
                // Try to play the audio file
                const playPromise = this.sounds.backgroundMusic.play();
                
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        console.log('Auto-play started successfully');
                    }).catch(error => {
                        console.log('Auto-play was prevented:', error);
                        // Auto-play was prevented, but don't show prompt
                    });
                }
            }
        }
    }

    playBackgroundMusic() {
        if (this.sounds.backgroundMusic) {
            if (this.sounds.backgroundMusic.melody) {
                // Play generated music
                this.playGeneratedMusic();
            } else {
                // Play audio file
                this.attemptAutoPlay();
            }
        }
    }

    playGeneratedMusic() {
        const music = this.sounds.backgroundMusic;
        if (!music.isPlaying) {
            music.isPlaying = true;
            music.startTime = this.audioContext.currentTime;
            music.currentTime = 0;
            this.playMelody();
        }
    }

    playMelody() {
        const music = this.sounds.backgroundMusic;
        if (!music.isPlaying) return;

        const totalDuration = music.melody.reduce((sum, note) => sum + note.duration, 0);
        const currentTime = music.currentTime % totalDuration;
        
        let accumulatedTime = 0;
        let currentNoteIndex = 0;
        
        // Find the current note based on accumulated time
        for (let i = 0; i < music.melody.length; i++) {
            if (accumulatedTime <= currentTime && currentTime < accumulatedTime + music.melody[i].duration) {
                currentNoteIndex = i;
                break;
            }
            accumulatedTime += music.melody[i].duration;
        }
        
        const note = music.melody[currentNoteIndex];
        
        // Create oscillator for current note
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(note.note, this.audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(music.volume * 0.3, this.audioContext.currentTime + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + note.duration);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + note.duration);
        
        // Schedule next note
        music.currentTime += note.duration;
        setTimeout(() => {
            if (music.isPlaying) {
                this.playMelody();
            }
        }, note.duration * 1000);
    }

    stopBackgroundMusic() {
        if (this.sounds.backgroundMusic) {
            if (this.sounds.backgroundMusic.melody) {
                // Stop generated music
                this.sounds.backgroundMusic.isPlaying = false;
            } else {
                // Stop audio file
                this.sounds.backgroundMusic.pause();
                this.sounds.backgroundMusic.currentTime = 0;
            }
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        
        if (this.isMuted) {
            this.stopBackgroundMusic();
        } else {
            this.playBackgroundMusic();
        }
        
        this.updateMuteButton();
    }

    createMuteButton() {
        const muteBtn = document.createElement('button');
        muteBtn.id = 'muteBtn';
        muteBtn.className = 'mute-btn';
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        muteBtn.style.cssText = `
            position: fixed;
            top: 30px;
            left: 30px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            font-size: 1.2rem;
            z-index: 100;
        `;
        
        muteBtn.addEventListener('click', () => this.toggleMute());
        muteBtn.addEventListener('mouseenter', () => {
            muteBtn.style.background = 'rgba(255, 255, 255, 0.3)';
            muteBtn.style.transform = 'scale(1.1)';
        });
        muteBtn.addEventListener('mouseleave', () => {
            muteBtn.style.background = 'rgba(255, 255, 255, 0.2)';
            muteBtn.style.transform = 'scale(1)';
        });
        
        document.body.appendChild(muteBtn);
    }

    updateMuteButton() {
        const muteBtn = document.getElementById('muteBtn');
        if (muteBtn) {
            const icon = muteBtn.querySelector('i');
            if (this.isMuted) {
                icon.className = 'fas fa-volume-mute';
            } else {
                icon.className = 'fas fa-volume-up';
            }
        }
    }

    updatePlayPauseButton(isPlaying) {
        const playPauseBtn = document.getElementById('playPauseBtn');
        if (playPauseBtn) {
            const icon = playPauseBtn.querySelector('i');
            if (isPlaying) {
                icon.className = 'fas fa-pause';
                playPauseBtn.title = 'Pause Music';
            } else {
                icon.className = 'fas fa-play';
                playPauseBtn.title = 'Play Music';
            }
        }
    }



    // Public methods for external use
    playHeartbeatSound() {
        this.playSound('heartbeat');
    }

    playConfettiSound() {
        this.playSound('confetti');
    }

    playBalloonPopSound() {
        this.playSound('balloonPop');
    }

    playTransitionSound() {
        this.playSound('transition');
    }

    startBackgroundMusic() {
        this.playSound('backgroundMusic');
    }

    toggleMusicPlayback() {
        if (this.sounds.backgroundMusic) {
            if (this.sounds.backgroundMusic.melody) {
                // Handle generated music
                if (this.sounds.backgroundMusic.isPlaying) {
                    this.sounds.backgroundMusic.isPlaying = false;
                    this.updatePlayPauseButton(false);
                } else {
                    this.playGeneratedMusic();
                }
            } else {
                // Handle audio file
                if (this.sounds.backgroundMusic.paused) {
                    this.sounds.backgroundMusic.play().catch(err => {
                        console.error('Failed to play music:', err);
                    });
                } else {
                    this.sounds.backgroundMusic.pause();
                }
            }
        }
    }

    stopAllSounds() {
        this.stopBackgroundMusic();
    }
}

// Initialize sound manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.soundManager = new SoundManager();
    
    // Connect play/pause button
    const playPauseBtn = document.getElementById('playPauseBtn');
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            if (window.soundManager) {
                window.soundManager.toggleMusicPlayback();
            }
        });
    }
    
    // Don't start music automatically - wait for love letter to be opened
    // Music will be triggered when user clicks the love letter
});

// Music will be started when love letter is opened, not on page load

// Music interaction will be handled by the love letter opening animation

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SoundManager;
}
