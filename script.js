// Landing Page Logic
function nextPage(pageNumber) {
    const currentPage = document.querySelector('.page.active');
    const nextPage = document.getElementById(`page${pageNumber}`);

    if (currentPage && nextPage) {
        currentPage.classList.remove('active');
        currentPage.classList.add('hidden');

        // Wait for fade out to complete before fading in
        setTimeout(() => {
            nextPage.classList.remove('hidden');
            nextPage.classList.add('active');
        }, 500);
    }
}

function openEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.classList.add('open');

    // No auto-navigation. User must click the letter.
    // Show a hint or just wait interactively.
}

function readLetter(event) {
    event.stopPropagation(); // Prevent bubbling if needed
    nextPage(4);
}

// Gold Dust Effect
function createGoldDust() {
    const dust = document.createElement('div');
    dust.classList.add('gold-dust');

    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 4 + 1; // 1px to 5px
    const duration = Math.random() * 10 + 10; // 10s to 20s

    dust.style.left = `${x}vw`;
    dust.style.top = `${y}vh`;
    dust.style.width = `${size}px`;
    dust.style.height = `${size}px`;
    dust.style.animationDuration = `${duration}s`;

    document.querySelector('.background-effects').appendChild(dust);

    setTimeout(() => {
        dust.remove();
    }, duration * 1000);
}

setInterval(createGoldDust, 200); // Generate dust continuously

let dodgeCount = 0;

function dodgeButton() {
    const noBtn = document.getElementById('noBtn');

    dodgeCount++;

    // After 5 dodges, the button gives up and disappears
    if (dodgeCount >= 5) {
        noBtn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        noBtn.style.opacity = '0';
        noBtn.style.pointerEvents = 'none';
        noBtn.style.transform = 'scale(0.5)';
        return;
    }

    // Move to body to avoid overflow:hidden clipping and transform context issues
    if (noBtn.parentNode !== document.body) {
        // Calculate current position to prevent jumping (optional, but 'fixed' usually needs it)
        // For simplicity, we just let it jump to the first random spot
        document.body.appendChild(noBtn);
    }

    const maxX = window.innerWidth - noBtn.offsetWidth - 50;
    const maxY = window.innerHeight - noBtn.offsetHeight - 50;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    const randomRotate = (Math.random() * 20) - 10; // -10 to 10 degrees tilt

    const funnyTexts = ["Eits!", "Gak Kena!", "Hayoo", "Wleee 😜", "Coba Lagi", "Ups!", "Kejar Dong"];
    noBtn.innerText = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transform = `rotate(${randomRotate}deg)`; // Wobbly movement
}

function acceptProposal() {
    // Hide the No button if it's still dragging around
    const noBtn = document.getElementById('noBtn');
    if (noBtn) {
        noBtn.style.display = 'none';
    }

    createRoseRain(); // Start rain immediately
    nextPage(5);
}

// Background Rose Petals
function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');

    const size = Math.random() * 15 + 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = Math.random() * 100 + 'vw';

    const colors = ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.1)', 'rgba(212, 175, 55, 0.1)', 'rgba(212, 175, 55, 0.05)']; // Modern Luxury Colors
    petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    petal.style.animationDuration = Math.random() * 5 + 5 + 's';

    document.querySelector('.background-effects').appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);
}

setInterval(createPetal, 500);

// Intense Rose Rain - Elegant Version (Now Heart Rain)
function createRoseRain() {
    for (let i = 0; i < 80; i++) { // Slightly fewer particles for cleaner look
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.innerHTML = '❤️'; // Changed to heart
            confetti.style.background = 'none';
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px'; // Slightly smaller variation
            confetti.style.opacity = Math.random() * 0.5 + 0.5; // Varying opacity

            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-50px';
            // Slower fall: 4s to 8s
            confetti.style.animationDuration = Math.random() * 4 + 4 + 's';

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 8000); // clear after 8s
        }, i * 70); // Slower generation rate
    }
}

// Page 6: 143 Reasons
function generateReasons() {
    const reasonsList = document.getElementById('reasonsList');
    if (!reasonsList) return;
    reasonsList.innerHTML = ''; // Clear existing

    const reasons = [
        "The way you smile", "Your laugh is my favorite sound", "How you make me feel safe",
        "The sparkle in your eyes", "Your kindness to others", "How you support my dreams",
        "Your beautiful soul", "The way you say my name", "Your intelligence", "Your sense of humor",
        "How you understand me", "Your beautiful voice", "Your unique style",
        "Your patience", "Your passion for life", "How you inspire me", "Your gentle nature",
        "The way you look when you're focused", "Your silly jokes", "How you make boring things fun",
        "Your polite attitude", "Your elegance", "Your confidence", "Your vulnerability",
        "How you always know what to say", "Your adventurous spirit", "The way you listen",
        "Your generosity", "How you make me a better person", "Your creativity", "The way you walk",
        "Your fashion sense", "How you handle challenges", "Your positive outlook", "Your cute photos",
        "Your morning texts", "How much you care", "Your loyalty", "Your beautiful face",
        "Your cute habits", "How you text me goodnight", "Your determination", "The way you express yourself",
        "Your empathy", "How you make me laugh when I'm sad", "Your strength", "The way you light up a room",
        "Your honesty", "How you value our relationship", "Your playfulness", "The chats we share",
        "Your dreams for the future", "How you challenge me", "Your thoughtfulness", "The way you apologize",
        "Your forgiveness", "How you celebrate my wins", "Your comfort when I lose", "Your independent spirit",
        "Your taste in music", "How you appreciate the little things", "Your spontaneity", "The way you tease me",
        "Your serious side", "How you make everyone feel welcome", "Your curiosity", "The way you explain things",
        "Your handwriting", "How you keep your promises", "Your reliability", "The way you look in photos",
        "Your infinite patience with me", "How you handle my moods", "Your encouragement", "Your intellect",
        "The way you think", "How you make time for me", "Your priorities", "The way you dress",
        "Your gorgeous hair", "How you organize things", "Your dedication", "The way you stand up for what's right",
        "Your beautiful mind", "How you surprise me", "Your consistent attention", "The way you respect me",
        "Your trust in me", "How you make me feel special", "Your compliments", "The way you accept my flaws",
        "Your growth mindset", "How you solve problems", "Your calm presence", "The way you get excited",
        "Your focus", "How you remember details", "Your storytelling", "The way you care for others",
        "Your hard work", "How you relax", "Your favorite movies", "The way you see the world",
        "Your unselfishness", "How you prioritize us", "Your wisdom", "The way you ask for advice",
        "Your independence", "How we are a team", "Your gentle critiques", "The way you handle stress",
        "Your optimism", "How you believe in me", "Your inner beauty", "The way you embrace change",
        "Your stability", "How you make me feel understood", "Your graceful nature", "Your photogenic smile",
        "Your romantic side", "How you keep secrets", "Your integrity", "The way you value family",
        "Your friendship", "How you are my best friend", "Your soul", "The way you make life an adventure",
        "Your fearlessness", "How you comfort me with words", "Your distinct laugh", "The way you notice things others don't",
        "Your perspective on life", "How you ground me", "Your soaring spirit", "The way you care unconditionally",
        "Your hidden talents", "How you make me proud", "Your resilience", "The way you never give up",
        "Your radiant energy", "How you make me feel like the only one", "Your constant support", "The way you define love",
        "Your existence makes my world complete", "Because you are YOU"
    ];

    // Ensure we have exactly 143. If less, fill with variations.
    while (reasons.length < 143) {
        reasons.push("Reason #" + (reasons.length + 1) + ": Just because I love you.");
    }

    reasons.slice(0, 143).forEach((reason, index) => {
        const div = document.createElement('div');
        div.classList.add('reason-item');
        div.style.animationDelay = `${index * 0.05}s`;
        div.innerHTML = `<span class="reason-num">${index + 1}.</span> ${reason}`;
        reasonsList.appendChild(div);
    });
}

// Music Control
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicPlayer = document.querySelector('.music-player');

function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.innerHTML = '⏸'; // Changed to pause icon
        if (musicPlayer) musicPlayer.classList.add('playing');
    } else {
        bgMusic.pause();
        musicBtn.innerHTML = '▶'; // Changed to play icon
        if (musicPlayer) musicPlayer.classList.remove('playing');
    }
}

// Try to autoplay on first interaction
document.body.addEventListener('click', function () {
    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            musicBtn.innerHTML = '⏸';
            if (musicPlayer) musicPlayer.classList.add('playing');
        }).catch(error => {
            console.log("Audio play failed (maybe blocked until interaction):", error);
        });
    }
}, { once: true }); // Only run once

// Call on load to be ready
document.addEventListener('DOMContentLoaded', () => {
    generateReasons();
    // Set initial volume if needed
    bgMusic.volume = 0.5;
    // Set initial icon
    if (musicBtn) musicBtn.innerHTML = '▶';
});
