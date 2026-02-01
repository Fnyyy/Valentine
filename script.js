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
