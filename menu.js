const groupes = document.querySelectorAll('.classe');
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){         
            entry.target.classList.add('case');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

groupes.forEach(groupe => observer.observe(groupe));


