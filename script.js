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
