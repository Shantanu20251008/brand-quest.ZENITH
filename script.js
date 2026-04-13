document.addEventListener('DOMContentLoaded', () => {

    // Subtle parallax effect on the main cover image
    const heroImg = document.getElementById('hero-img');
    const imageSide = document.querySelector('.cover-image-side');
    
    if (heroImg && imageSide) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            // Only parallax if we are in the hero section approx
            if (scrollPos < window.innerHeight) {
                // Move the image slightly downwards as we scroll down to create depth
                heroImg.style.transform = `translateY(${scrollPos * 0.25}px) scale(1.05)`;
            }
        });

        // Initialize slight scale to allow for parallax movement without cutting edges
        heroImg.style.transform = `scale(1.05)`;
        heroImg.style.transition = `transform 0.1s out`;
    }

    // Smooth reveal for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    const checkGalleryReveal = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        galleryItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < triggerBottom) {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial gallery states
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = 'all 1s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });

    window.addEventListener('scroll', checkGalleryReveal);
    checkGalleryReveal(); // Check on load
});
