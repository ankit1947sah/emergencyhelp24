document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const themeToggle = document.getElementById('theme-toggle');
    const voiceToggle = document.getElementById('voice-toggle');
    const body = document.body;
    const locationStatus = document.getElementById('location-status');
    const cards = document.querySelectorAll('.card');

    // --- State ---
    let voiceEnabled = false;
    const synth = window.speechSynthesis;

    // --- Theme Toggle Logic ---
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.classList.add(savedTheme);
    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
        }
        updateThemeIcon();
        speak('Theme switched');
    });

    function updateThemeIcon() {
        const icon = themeToggle.querySelector('i');
        if (body.classList.contains('dark-mode')) {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    }

    // --- Voice Feedback Logic ---
    voiceToggle.addEventListener('click', () => {
        voiceEnabled = !voiceEnabled;
        const icon = voiceToggle.querySelector('i');
        if (voiceEnabled) {
            icon.classList.replace('fa-volume-up', 'fa-volume-mute');
            voiceToggle.style.color = '#ff6b6b';
            speak('Voice guidance enabled');
        } else {
            icon.classList.replace('fa-volume-mute', 'fa-volume-up');
            voiceToggle.style.color = '';
            speak('Voice guidance disabled');
        }
    });

    function speak(text) {
        if (!voiceEnabled || !synth) return;
        
        // Cancel any ongoing speech
        synth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        utterance.pitch = 1;
        synth.speak(utterance);
    }

    // --- Card Interactions ---
    cards.forEach(card => {
        const serviceName = card.dataset.service;
        
        card.addEventListener('mouseenter', () => {
            if (serviceName) {
                speak(`Emergency Service: ${serviceName}`);
            }
        });

        // Ripple Effect on Click
        card.addEventListener('mousedown', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            const x = e.clientX - this.offsetLeft;
            const y = e.clientY - this.offsetTop;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // --- Geolocation ---
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                locationStatus.innerHTML = '<i class="fas fa-check-circle"></i> Location Verified';
                locationStatus.style.color = '#6bc19c';
            },
            (error) => {
                locationStatus.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Location Unavailable';
                locationStatus.style.color = '#ff6b6b';
            }
        );
    } else {
        locationStatus.innerHTML = '<i class="fas fa-ban"></i> Geo-API Not Supported';
    }

    // --- Micro-interactions (Button Glow) ---
    const emergencyBtn = document.getElementById('emergency-btn');
    emergencyBtn.addEventListener('mouseenter', () => {
        speak('Emergency button. Click to call one one two.');
    });

});
