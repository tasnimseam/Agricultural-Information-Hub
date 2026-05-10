// সব বাটন এবং কার্ডগুলোকে সিলেক্ট করা
const filterButtons = document.querySelectorAll('.filter-btn');
const guideCards = document.querySelectorAll('.guide-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-target');

        guideCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            // যদি 'all' ক্লিক হয় অথবা কার্ডের ক্যাটাগরি বাটনের সাথে মিলে যায়
            if (category === 'all' || category === cardCategory) {
                card.style.display = 'block'; // দেখাবে
            } else {
                card.style.display = 'none';  // হাইড করবে
            }
        });
    });
});