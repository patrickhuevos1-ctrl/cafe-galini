// Find the mobile menu button and the navigation wrapper
const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.navigation');

// Only attach behavior if both elements exist on the page
if (navToggle && navigation) {
    navToggle.addEventListener('click', () => {
        // Toggle the open class on the nav container
        const isOpen = navigation.classList.toggle('open');

        // Keep aria-expanded in sync for accessibility
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}
