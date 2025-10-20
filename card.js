const updateCurrentTime = () => {
    const currentTime = new Date();

    const nigerianOffset = 60* 60 * 1000;

    const nigerianTimeInms = currentTime.getTime() + nigerianOffset;

    document.querySelector('[data-testid="test-user-time"]').innerHTML = nigerianTimeInms
}

setInterval(updateCurrentTime, 100);

// Hamburger menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('show');
        });
        
        mobileMenu.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('show');
            }
        });
    }
});