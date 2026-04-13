document.addEventListener('DOMContentLoaded', () => {

    // Subtle parallax, smooth resize, and reshaping effect on the main cover image
    const heroImg = document.getElementById('hero-img');
    const imageSide = document.querySelector('.cover-image-side');
    const imageMask = document.querySelector('.image-mask');
    
    if (heroImg && imageSide) {
        // Anchor the zoom to the top center so the model's face is always visible
        heroImg.style.transformOrigin = 'top center';

        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            const windowHeight = window.innerHeight;
            
            // Apply effect until the user scrolls past the first "page"
            if (scrollPos <= windowHeight) {
                const scrollFraction = scrollPos / windowHeight;
                
                // Calculate scale: starts at 1.05 and scales up as user scrolls down
                const scaleValue = 1.05 + scrollFraction * 0.35;
                
                // Parallax down while zooming in
                heroImg.style.transform = `translateY(${scrollPos * 0.15}px) scale(${scaleValue})`;

                // Dynamically reshape the clipping mask to fully reveal the image
                if (imageMask) {
                    // Starts at 25% clip and interpolates to 0% as you scroll down
                    const topCornerClip = Math.max(0, 25 - (scrollFraction * 35));
                    imageMask.style.clipPath = `polygon(${topCornerClip}% 0, 100% 0, 100% 100%, 0 100%)`;
                }
            }
        });

        // Initialize slight scale
        heroImg.style.transform = `scale(1.05)`;
        heroImg.style.transition = `transform 0.05s ease-out`;
        if (imageMask) {
            imageMask.style.transition = `clip-path 0.05s ease-out`;
        }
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

    // Marquee Hover Slowdown Effect
    const marqueeContainer = document.querySelector('.diagonal-marquee');
    const marqueeContent = document.querySelector('.marquee-content');
    
    if (marqueeContainer && marqueeContent) {
        let marqueeAnim;
        // Wait briefly to ensure CSS animation is registered by the browser
        setTimeout(() => {
            const animations = marqueeContent.getAnimations();
            if (animations.length > 0) {
                marqueeAnim = animations[0];
            }
        }, 100);

        let targetRate = 1.0;
        let currentRate = 1.0;

        const lerpMarqueeRate = () => {
            if (!marqueeAnim) return;

            // Interpolate towards the target rate
            currentRate += (targetRate - currentRate) * 0.05;
            marqueeAnim.playbackRate = currentRate;
            
            // Keep running the loop if we haven't reached the target
            if (Math.abs(targetRate - currentRate) > 0.01) {
                requestAnimationFrame(lerpMarqueeRate);
            } else {
                marqueeAnim.playbackRate = targetRate; // Snap exactly
            }
        };

        marqueeContainer.addEventListener('mouseenter', () => {
            targetRate = 0.15; // Slow down drastically
            requestAnimationFrame(lerpMarqueeRate);
        });

        marqueeContainer.addEventListener('mouseleave', () => {
            targetRate = 1.0; // Return to normal speed
            requestAnimationFrame(lerpMarqueeRate);
        });
    }
});
