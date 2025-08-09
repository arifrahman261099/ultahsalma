// Analytics and tracking for birthday website

class AnalyticsManager {
    constructor() {
        this.startTime = Date.now();
        this.events = [];
        this.userInteractions = [];
        this.init();
    }

    init() {
        this.trackPageLoad();
        this.trackUserInteractions();
        this.trackPerformance();
        this.trackErrors();
        this.createAnalyticsDashboard();
    }

    trackPageLoad() {
        const pageData = {
            timestamp: new Date().toISOString(),
            page: window.location.pathname,
            userAgent: navigator.userAgent,
            screenSize: `${window.screen.width}x${window.screen.height}`,
            viewport: `${window.innerWidth}x${window.innerHeight}`,
            referrer: document.referrer || 'direct'
        };

        this.events.push({
            type: 'page_load',
            data: pageData
        });

        console.log('📊 Page loaded:', pageData);
    }

    trackUserInteractions() {
        // Track clicks
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-track]') || e.target;
            const trackData = target.dataset.track;
            
            if (trackData) {
                this.trackEvent('click', {
                    element: target.tagName,
                    text: target.textContent?.substring(0, 50),
                    data: trackData,
                    position: `${e.clientX},${e.clientY}`
                });
            }
        });

        // Track form submissions
        document.addEventListener('submit', (e) => {
            this.trackEvent('form_submit', {
                form: e.target.id || 'unknown',
                action: e.target.action
            });
        });

        // Track navigation
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href) {
                this.trackEvent('navigation', {
                    from: window.location.pathname,
                    to: link.href,
                    text: link.textContent?.substring(0, 50)
                });
            }
        });

        // Track scroll depth
        let maxScroll = 0;
        document.addEventListener('scroll', () => {
            const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                if (maxScroll % 25 === 0) { // Track every 25%
                    this.trackEvent('scroll_depth', {
                        depth: maxScroll,
                        page: window.location.pathname
                    });
                }
            }
        });

        // Track time spent
        setInterval(() => {
            const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
            if (timeSpent % 30 === 0) { // Track every 30 seconds
                this.trackEvent('time_spent', {
                    seconds: timeSpent,
                    page: window.location.pathname
                });
            }
        }, 1000);
    }

    trackPerformance() {
        // Track page load performance
        window.addEventListener('load', () => {
            const loadTime = Date.now() - this.startTime;
            this.trackEvent('performance', {
                loadTime: loadTime,
                page: window.location.pathname
            });
        });

        // Track resource loading
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                if (entry.entryType === 'resource') {
                    this.trackEvent('resource_load', {
                        name: entry.name,
                        duration: entry.duration,
                        size: entry.transferSize
                    });
                }
            });
        });

        observer.observe({ entryTypes: ['resource'] });
    }

    trackErrors() {
        // Track JavaScript errors
        window.addEventListener('error', (e) => {
            this.trackEvent('error', {
                message: e.message,
                filename: e.filename,
                lineno: e.lineno,
                colno: e.colno,
                page: window.location.pathname
            });
        });

        // Track unhandled promise rejections
        window.addEventListener('unhandledrejection', (e) => {
            this.trackEvent('promise_rejection', {
                reason: e.reason,
                page: window.location.pathname
            });
        });
    }

    trackEvent(type, data) {
        const event = {
            type,
            data,
            timestamp: new Date().toISOString(),
            page: window.location.pathname,
            sessionId: this.getSessionId()
        };

        this.events.push(event);
        this.userInteractions.push(event);

        // Keep only last 100 events
        if (this.events.length > 100) {
            this.events.shift();
        }

        console.log('📊 Event tracked:', event);
    }

    getSessionId() {
        let sessionId = localStorage.getItem('birthday_session_id');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('birthday_session_id', sessionId);
        }
        return sessionId;
    }

    createAnalyticsDashboard() {
        // Create floating analytics button
        const analyticsBtn = document.createElement('button');
        analyticsBtn.innerHTML = '📊';
        analyticsBtn.title = 'Analytics Dashboard';
        analyticsBtn.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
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
            z-index: 1000;
        `;

        analyticsBtn.addEventListener('mouseenter', () => {
            analyticsBtn.style.background = 'rgba(255, 255, 255, 0.3)';
            analyticsBtn.style.transform = 'scale(1.1)';
        });

        analyticsBtn.addEventListener('mouseleave', () => {
            analyticsBtn.style.background = 'rgba(255, 255, 255, 0.2)';
            analyticsBtn.style.transform = 'scale(1)';
        });

        analyticsBtn.addEventListener('click', () => {
            this.showAnalyticsDashboard();
        });

        document.body.appendChild(analyticsBtn);
    }

    showAnalyticsDashboard() {
        const dashboard = document.createElement('div');
        dashboard.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            backdrop-filter: blur(10px);
        `;

        const stats = this.getAnalyticsStats();
        
        dashboard.innerHTML = `
            <div style="background: rgba(255, 255, 255, 0.1); padding: 30px; border-radius: 20px; color: white; max-width: 600px; max-height: 80vh; overflow-y: auto;">
                <h2 style="color: #ff9ff3; margin-bottom: 20px; text-align: center;">📊 Analytics Dashboard</h2>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; text-align: center;">
                        <h3 style="color: #ff6b6b; margin-bottom: 10px;">Events</h3>
                        <p style="font-size: 2rem; font-weight: bold;">${stats.totalEvents}</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; text-align: center;">
                        <h3 style="color: #feca57; margin-bottom: 10px;">Time Spent</h3>
                        <p style="font-size: 2rem; font-weight: bold;">${stats.timeSpent}s</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; text-align: center;">
                        <h3 style="color: #48dbfb; margin-bottom: 10px;">Clicks</h3>
                        <p style="font-size: 2rem; font-weight: bold;">${stats.clicks}</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; text-align: center;">
                        <h3 style="color: #ff9ff3; margin-bottom: 10px;">Errors</h3>
                        <p style="font-size: 2rem; font-weight: bold;">${stats.errors}</p>
                    </div>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="color: #ff9ff3; margin-bottom: 15px;">Recent Events</h3>
                    <div style="max-height: 200px; overflow-y: auto;">
                        ${this.getRecentEventsHTML()}
                    </div>
                </div>

                <div style="text-align: center;">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background: linear-gradient(45deg, #ff6b6b, #feca57); color: white; border: none; padding: 10px 20px; border-radius: 10px; cursor: pointer; margin: 5px;">
                        Close
                    </button>
                    <button onclick="window.analyticsManager.exportData()" style="background: rgba(255, 255, 255, 0.2); color: white; border: none; padding: 10px 20px; border-radius: 10px; cursor: pointer; margin: 5px;">
                        Export Data
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(dashboard);

        // Auto-close after 30 seconds
        setTimeout(() => {
            if (dashboard.parentNode) {
                dashboard.parentNode.removeChild(dashboard);
            }
        }, 30000);
    }

    getAnalyticsStats() {
        const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
        const clicks = this.events.filter(e => e.type === 'click').length;
        const errors = this.events.filter(e => e.type === 'error' || e.type === 'promise_rejection').length;

        return {
            totalEvents: this.events.length,
            timeSpent: timeSpent,
            clicks: clicks,
            errors: errors
        };
    }

    getRecentEventsHTML() {
        const recentEvents = this.events.slice(-10).reverse();
        return recentEvents.map(event => `
            <div style="background: rgba(255, 255, 255, 0.1); padding: 10px; margin: 5px 0; border-radius: 5px; font-size: 0.9rem;">
                <strong>${event.type}</strong> - ${new Date(event.timestamp).toLocaleTimeString()}
                <br><small>${JSON.stringify(event.data).substring(0, 100)}...</small>
            </div>
        `).join('');
    }

    exportData() {
        const data = {
            sessionId: this.getSessionId(),
            startTime: new Date(this.startTime).toISOString(),
            endTime: new Date().toISOString(),
            events: this.events,
            stats: this.getAnalyticsStats()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics_${this.getSessionId()}_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);

        console.log('📊 Analytics data exported');
    }

    // Track specific game events
    trackGameEvent(gameType, eventType, data = {}) {
        this.trackEvent('game_event', {
            gameType,
            eventType,
            ...data
        });
    }

    // Track music events
    trackMusicEvent(eventType, data = {}) {
        this.trackEvent('music_event', {
            eventType,
            ...data
        });
    }

    // Track chat events
    trackChatEvent(eventType, data = {}) {
        this.trackEvent('chat_event', {
            eventType,
            ...data
        });
    }

    // Track customization events
    trackCustomizationEvent(eventType, data = {}) {
        this.trackEvent('customization_event', {
            eventType,
            ...data
        });
    }

    // Get user engagement score
    getEngagementScore() {
        const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
        const interactions = this.userInteractions.length;
        const errors = this.events.filter(e => e.type === 'error').length;
        
        // Simple scoring algorithm
        let score = 0;
        score += Math.min(timeSpent / 60, 10); // Time bonus (max 10 points)
        score += Math.min(interactions / 10, 20); // Interaction bonus (max 20 points)
        score -= errors * 2; // Error penalty
        
        return Math.max(0, Math.round(score));
    }

    // Send analytics to server (if needed)
    sendAnalyticsToServer() {
        const data = {
            sessionId: this.getSessionId(),
            events: this.events,
            stats: this.getAnalyticsStats(),
            engagementScore: this.getEngagementScore()
        };

        // Example: Send to server
        // fetch('/api/analytics', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });

        console.log('📊 Analytics data ready to send:', data);
    }
}

// Initialize analytics when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.analyticsManager = new AnalyticsManager();
    
    // Send analytics when page unloads
    window.addEventListener('beforeunload', function() {
        window.analyticsManager.sendAnalyticsToServer();
    });
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnalyticsManager;
}
