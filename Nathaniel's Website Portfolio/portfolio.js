const observerOptions = {
    root: null,
    threshold: 0.2 
};

const animateIn = (target) => {
    anime({
        targets: target,
        translateY: [30, 0],
        opacity: [0, 1], 
        duration: 800,
        easing: 'easeOutExpo',
        delay: 200
    });
};


const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateIn(entry.target);
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);


document.querySelectorAll('.reveal-text').forEach(el => {
  
    el.style.opacity = 0; 
    observer.observe(el);
});

