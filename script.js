// ...existing code...

// Add smooth scroll for navigation links (if you add a nav bar)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add input highlight on focus for contact form
document.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('focus', function() {
        this.style.backgroundColor = '#e0f7fa';
    });
    el.addEventListener('blur', function() {
        this.style.backgroundColor = '';
    });
});

// Show a floating "Back to Top" button
const topBtn = document.createElement('button');
topBtn.textContent = '↑ Top';
topBtn.style.position = 'fixed';
topBtn.style.right = '20px';
topBtn.style.bottom = '60px';
topBtn.style.display = 'none';
topBtn.style.padding = '0.7rem 1rem';
topBtn.style.background = '#0077b6';
topBtn.style.color = '#fff';
topBtn.style.border = 'none';
topBtn.style.borderRadius = '50px';
topBtn.style.cursor = 'pointer';
topBtn.style.zIndex = '1000';
topBtn.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
document.body.appendChild(topBtn);

window.addEventListener('scroll', () => {
    topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});
topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Animate sections on scroll with delay for smoother effect
const sections = document.querySelectorAll('section');
const revealSection = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transition = 'opacity 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1)';
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};
const sectionObserver = new IntersectionObserver(revealSection, {
    threshold: 0.15
});
sections.forEach((sec, i) => {
    sec.style.opacity = 0;
    sec.style.transform = 'translateY(40px)';
    sec.style.transition = 'none';
    sectionObserver.observe(sec);
});

// Contact form feedback
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    status.textContent = 'Thank you for reaching out, ' + document.getElementById('name').value + '!';
    setTimeout(() => { status.textContent = ''; }, 4000);
    this.reset();
});

// Footer email hover effect and click
const footerEmail = document.getElementById('footerEmail');
footerEmail.style.cursor = 'pointer';
footerEmail.addEventListener('mouseenter', () => {
    footerEmail.style.textDecoration = 'underline';
});

// Dynamic year in footer
//document.getElementById('footerYear').textContent = `© ${new Date().getFullYear()} Rajneesh`;
document.getElementById('footerYear').textContent = new Date().getFullYear();
