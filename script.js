// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Smooth follow for the outer circle
    gsap.to(cursorFollower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
    });
});

// Hover effect for links
const links = document.querySelectorAll('a, button, .bento-item, .case-card');

links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.borderColor = 'var(--accent-color)';
    });
    
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.borderColor = 'rgba(255, 255, 255, 0.4)';
    });
});

// Initial Load Animation
const tl = gsap.timeline();

tl.fromTo('.hero-title', 
    { y: 50, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
)
.fromTo('.hero-subtitle', 
    { y: 20, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 
    "-=0.6"
)
.fromTo('.hero-text', 
    { y: 20, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 
    "-=0.6"
)
.fromTo('.navbar', 
    { y: -50, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, 
    "-=0.8"
);

// Parallax effect for Hero Image
gsap.to('.hero-bg img', {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Fade Up Sections
const fadeUpElements = document.querySelectorAll('.section-title, .about-text p, .stats, .services-header p, .bento-item, .contact-cta, .contact-info');

fadeUpElements.forEach((el) => {
    gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Cases Reveal Animation
const cases = document.querySelectorAll('.case-card');

cases.forEach((card) => {
    gsap.fromTo(card,
        { y: 100, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: "top 80%",
            }
        }
    );
    
    // Parallax image within case card
    const img = card.querySelector('.case-img img');
    gsap.fromTo(img,
        { scale: 1.2 },
        {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        }
    );
});

// Stats Counter Animation
const stats = document.querySelectorAll('.stat-number');

stats.forEach(stat => {
    const text = stat.innerText;
    const num = parseInt(text.replace(/\D/g,''));
    
    ScrollTrigger.create({
        trigger: stat,
        start: "top 90%",
        once: true,
        onEnter: () => {
            gsap.fromTo(stat, 
                { innerHTML: 0 }, 
                { 
                    innerHTML: num, 
                    duration: 2, 
                    ease: "power2.out", 
                    snap: { innerHTML: 1 },
                    onUpdate: function() {
                        stat.innerHTML = "+" + Math.round(this.targets()[0].innerHTML);
                    }
                }
            );
        }
    });
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
