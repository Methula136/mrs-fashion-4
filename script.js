/* ========================================
   VIDEO BACKGROUND & LOADING SCREEN CONTROLLER
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    const backgroundVideo = document.getElementById('backgroundVideo');
    const brightnessOverlay = document.getElementById('brightnessOverlay');
    const bandName = document.getElementById('bandName');

    // Timeline:
    // 0s - 2s: Loading screen visible
    // 2s: Loading screen fades out, video already playing but user doesn't see it yet
    // 2.5s: Band name starts fading in with animation
    // 2.5s - 6.5s: Brightness overlay gradually increases (4s duration)
    // 3s+: Band name and navigation are visible, video is darkened

    // Step 1: Hide loading screen after 2 seconds
    setTimeout(function() {
        loadingScreen.classList.add('hidden');
    }, 2000);

    // Step 2: Start video fade-out and brightness overlay fade-in after 2.5 seconds
    // This creates the effect of the video dimming as the band name appears
    setTimeout(function() {
        backgroundVideo.classList.add('fade-out');
        brightnessOverlay.classList.add('active');
    }, 2500);

    // Step 3: Ensure video autoplay and proper playback
    backgroundVideo.play().catch(function(error) {
        console.log('Autoplay failed (expected on some browsers):', error);
        // Fallback: user interaction will play the video if autoplay fails
        document.body.addEventListener('click', function() {
            backgroundVideo.play();
        }, { once: true });
    });

    // Step 4: Ensure video is muted (required for autoplay in most browsers)
    backgroundVideo.muted = true;

    // Optional: Add scroll-based interactivity in the future
    console.log('Mrs. Fashion website loaded - Video background active');
});

/* ========================================
   OPTIONAL: SCROLL ANIMATIONS
   ======================================== */

// You can add scroll-based effects here in the future
window.addEventListener('scroll', function() {
    // Example: Add fade effects as user scrolls
});

/* ========================================
   OPTIONAL: RESPONSIVE VIDEO HANDLING
   ======================================== */

// Ensure video plays on mobile devices
document.addEventListener('visibilitychange', function() {
    const backgroundVideo = document.getElementById('backgroundVideo');
    
    if (document.hidden) {
        // Pause video when tab is not visible
        backgroundVideo.pause();
    } else {
        // Resume video when tab becomes visible
        backgroundVideo.play().catch(function(error) {
            console.log('Failed to resume video:', error);
        });
    }
});
