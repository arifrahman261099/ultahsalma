// Configuration file for Birthday Website
// Edit these values to customize the website

const CONFIG = {
    // Personal Information
    name: "Salma",
    age: 24,
    birthdayDate: "2024-12-25", // Format: YYYY-MM-DD
    
    // Messages
    messages: {
        opening: "Di hari yang istimewa ini, aku ingin mengucapkan selamat ulang tahun yang penuh cinta dan kebahagiaan untukmu...",
        timeline: "Dari kecil sampai sekarang, kamu selalu istimewa di hatiku",
        loveMessage: [
            "Setiap hari bersamamu adalah hadiah terindah dalam hidupku. Kamu membuat setiap detik terasa berharga dengan senyumanmu yang menawan dan hatimu yang penuh cinta.",
            "Di ulang tahunmu yang ke-24 ini, aku berdoa semoga Allah selalu melimpahkan keberkahan, kesehatan, dan kebahagiaan dalam setiap langkahmu.",
            "Terima kasih telah menjadi bagian terindah dalam hidupku. Aku mencintaimu dengan sepenuh hati."
        ],
        finalWish: [
            "Semoga di usia yang baru ini, kamu semakin cantik, semakin bijak, dan semakin bahagia.",
            "Selamat ulang tahun, sayang! 🎂🎉"
        ],
        signature: "Pacarmu"
    },
    
    // Timeline Configuration
    timeline: [
        {
            year: "2000",
            title: "Bayi Salma",
            icon: "fas fa-baby",
            description: "Awal kehidupan yang indah",
            message: "Dimulai dengan tangisan pertama yang membahagiakan"
        },
        {
            year: "2005",
            title: "Salma Kecil",
            icon: "fas fa-child",
            description: "Masa kanak-kanak yang ceria",
            message: "Senyumanmu yang polos mengisi setiap hari"
        },
        {
            year: "2010",
            title: "Salma SD",
            icon: "fas fa-graduation-cap",
            description: "Masa sekolah dasar yang penuh semangat",
            message: "Belajar dan bermain dengan hati yang gembira"
        },
        {
            year: "2015",
            title: "Salma Remaja",
            icon: "fas fa-user-graduate",
            description: "Masa remaja yang penuh semangat",
            message: "Menggapai mimpi dengan tekad yang kuat"
        },
        {
            year: "2020",
            title: "Salma Dewasa",
            icon: "fas fa-heart",
            description: "Wanita dewasa yang bijaksana",
            message: "Menemukan cinta dan kebahagiaan sejati"
        },
        {
            year: "2024",
            title: "Salma Sekarang",
            icon: "fas fa-crown",
            description: "Wanita cantik yang sempurna",
            message: "Kamu adalah hadiah terindah dalam hidupku"
        }
    ],
    
    // Colors and Theme
    colors: {
        primary: "#ff9ff3",
        secondary: "#ff6b6b",
        accent: "#feca57",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    
    // Animation Settings
    animations: {
        autoPlayDuration: 5000, // 5 seconds per section
        transitionDuration: 800, // 0.8 seconds
        floatingSpeed: 6, // seconds
        balloonSpeed: 8 // seconds
    },
    
    // Features
    features: {
        enableMusic: true,
        enableFullscreen: true,
        enableTouchNavigation: true,
        enableKeyboardNavigation: true,
        enableAutoPlay: true,
        enableConfetti: true,
        enableBalloons: true,
        enableFloatingHearts: true
    },
    
    // Music Configuration (if enabled)
    music: {
        file: "perfect.mp3", // Use the provided music file
        volume: 0.3,
        loop: true,
        autoPlay: true
    },
    
    // Photo Configuration
    photos: {
        enableRealPhotos: true, // Set to true to use real photos
        photoPaths: {
            baby: "photos/baby-salma.jpg",
            child: "photos/child-salma.jpg",
            teen: "photos/teen-salma.jpg",
            adult: "photos/adult-salma.jpg"
        }
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
