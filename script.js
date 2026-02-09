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
