// Sharing and screenshot functionality for birthday website

class SharingManager {
    constructor() {
        this.init();
    }

    init() {
        this.createSharingButtons();
        this.initScreenshot();
    }

    createSharingButtons() {
        const sharingContainer = document.createElement('div');
        sharingContainer.id = 'sharingContainer';
        sharingContainer.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            z-index: 100;
        `;

        // Screenshot button
        const screenshotBtn = this.createButton('📸', 'Ambil Screenshot', () => {
            this.takeScreenshot();
        });

        // Share button
        const shareBtn = this.createButton('📤', 'Bagikan', () => {
            this.shareWebsite();
        });

        // Download button
        const downloadBtn = this.createButton('💾', 'Download', () => {
            this.downloadWebsite();
        });

        sharingContainer.appendChild(screenshotBtn);
        sharingContainer.appendChild(shareBtn);
        sharingContainer.appendChild(downloadBtn);

        document.body.appendChild(sharingContainer);
    }

    createButton(icon, tooltip, onClick) {
        const button = document.createElement('button');
        button.innerHTML = icon;
        button.title = tooltip;
        button.style.cssText = `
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
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        button.addEventListener('mouseenter', () => {
            button.style.background = 'rgba(255, 255, 255, 0.3)';
            button.style.transform = 'scale(1.1)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.background = 'rgba(255, 255, 255, 0.2)';
            button.style.transform = 'scale(1)';
        });

        button.addEventListener('click', onClick);

        return button;
    }

    async takeScreenshot() {
        try {
            // Hide sharing buttons temporarily
            const sharingContainer = document.getElementById('sharingContainer');
            const originalDisplay = sharingContainer.style.display;
            sharingContainer.style.display = 'none';

            // Use html2canvas if available, otherwise use native screenshot
            if (typeof html2canvas !== 'undefined') {
                const canvas = await html2canvas(document.body, {
                    backgroundColor: null,
                    scale: 2,
                    useCORS: true,
                    allowTaint: true
                });

                // Convert to blob and download
                canvas.toBlob((blob) => {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'birthday-salma.png';
                    a.click();
                    URL.revokeObjectURL(url);
                });

                this.showNotification('Screenshot berhasil diambil! 📸');
            } else {
                // Fallback: use browser's print to PDF
                window.print();
                this.showNotification('Menggunakan print untuk screenshot');
            }

            // Restore sharing buttons
            sharingContainer.style.display = originalDisplay;
        } catch (error) {
            console.error('Screenshot error:', error);
            this.showNotification('Gagal mengambil screenshot');
        }
    }

    shareWebsite() {
        if (navigator.share) {
            navigator.share({
                title: 'Happy Birthday Salma! 🎉',
                text: 'Lihat website ulang tahun yang indah ini!',
                url: window.location.href
            }).then(() => {
                this.showNotification('Berhasil dibagikan! 📤');
            }).catch((error) => {
                console.error('Share error:', error);
                this.fallbackShare();
            });
        } else {
            this.fallbackShare();
        }
    }

    fallbackShare() {
        // Create share dialog
        const shareDialog = document.createElement('div');
        shareDialog.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 3000;
        `;

        const shareContent = document.createElement('div');
        shareContent.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            margin: 20px;
        `;

        shareContent.innerHTML = `
            <h3>Bagikan Website Ini</h3>
            <p>Salin link di bawah ini:</p>
            <input type="text" value="${window.location.href}" readonly style="width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ddd; border-radius: 5px;">
            <button onclick="navigator.clipboard.writeText('${window.location.href}').then(() => alert('Link berhasil disalin!'))" style="background: #ff6b6b; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin: 10px;">
                Salin Link
            </button>
            <button onclick="this.parentElement.parentElement.remove()" style="background: #666; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin: 10px;">
                Tutup
            </button>
        `;

        shareDialog.appendChild(shareContent);
        document.body.appendChild(shareDialog);
    }

    downloadWebsite() {
        // Create a simple HTML file with all content
        const htmlContent = `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Happy Birthday Salma! 🎉</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
            padding: 20px;
            color: white;
            text-align: center;
        }
        .birthday-card {
            background: rgba(255, 255, 255, 0.1);
            padding: 40px;
            border-radius: 20px;
            backdrop-filter: blur(10px);
            margin: 20px auto;
            max-width: 600px;
        }
        h1 {
            font-size: 3rem;
            margin-bottom: 20px;
            background: linear-gradient(45deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .message {
            font-size: 1.2rem;
            line-height: 1.8;
            margin: 20px 0;
        }
        .signature {
            font-style: italic;
            margin-top: 30px;
        }
    </style>
</head>
<body>
    <div class="birthday-card">
        <h1>Happy Birthday Salma! 🎉</h1>
        <div class="message">
            <p>Di hari yang istimewa ini, aku ingin mengucapkan selamat ulang tahun yang penuh cinta dan kebahagiaan untukmu.</p>
            <p>Setiap hari bersamamu adalah hadiah terindah dalam hidupku. Kamu membuat setiap detik terasa berharga dengan senyumanmu yang menawan dan hatimu yang penuh cinta.</p>
            <p>Di ulang tahunmu yang ke-24 ini, aku berdoa semoga Allah selalu melimpahkan keberkahan, kesehatan, dan kebahagiaan dalam setiap langkahmu.</p>
            <p>Semoga di usia yang baru ini, kamu semakin cantik, semakin bijak, dan semakin bahagia.</p>
            <p>Selamat ulang tahun, sayang! 🎂🎉</p>
        </div>
        <div class="signature">
            <p>Dengan cinta,</p>
            <p><strong>Pacarmu</strong></p>
        </div>
    </div>
</body>
</html>`;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'birthday-salma.html';
        a.click();
        URL.revokeObjectURL(url);

        this.showNotification('Website berhasil didownload! 💾');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            z-index: 4000;
            animation: slideIn 0.3s ease-out;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    initScreenshot() {
        // Add html2canvas library if not present
        if (typeof html2canvas === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
            document.head.appendChild(script);
        }

        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize sharing manager
document.addEventListener('DOMContentLoaded', function() {
    window.sharingManager = new SharingManager();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SharingManager;
}
