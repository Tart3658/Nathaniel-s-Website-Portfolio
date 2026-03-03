let topnav = $(".topnav");
const observerOptions = {
    root: null, // use the viewport
    threshold: 0.2 // trigger when 20% of the element is visible
};

// Define the Animation Function
const animateIn = (target) => {
    anime({
        targets: target,
        translateY: [30, 0], // Move from 30px down to original position
        opacity: [0, 1],     // Fade from transparent to visible
        duration: 800,
        easing: 'easeOutExpo',
        delay: 200
    });
};

// Create the Observer
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateIn(entry.target);
            observer.unobserve(entry.target); // Stop watching once animated
        }
    });
}, observerOptions);

// Tell the observer to watch every element with the 'reveal-text' class
document.querySelectorAll('.reveal-text').forEach(el => {
    // Optional: Hide them initially via JS so they don't flash before animating
    el.style.opacity = 0; 
    observer.observe(el);
});