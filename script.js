// ========================================
// TECHVISION CAMEROUN - Script JS
// feature/js-interactions
// ========================================

// ===== 1. MENU BURGER POUR MOBILE =====
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animation du burger
    burger.classList.toggle('actif');
    const spans = burger.querySelectorAll('span');
    if (burger.classList.contains('actif')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.classList.remove('actif');
        const spans = burger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===== 2. CARROUSEL D'IMAGES =====
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let indexActuel = 0;
let intervalCarrousel;

function afficherSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    indexActuel = (n + slides.length) % slides.length;
    slides[indexActuel].classList.add('active');
}

function slidesSuivant() {
    afficherSlide(indexActuel + 1);
}

function slidesPrecedent() {
    afficherSlide(indexActuel - 1);
}

nextBtn.addEventListener('click', () => {
    slidesSuivant();
    resetInterval();
});

prevBtn.addEventListener('click', () => {
    slidesPrecedent();
    resetInterval();
});

function demarrerInterval() {
    intervalCarrousel = setInterval(slidesSuivant, 3500);
}

function resetInterval() {
    clearInterval(intervalCarrousel);
    demarrerInterval();
}

// Démarrage automatique du carrousel
demarrerInterval();

// ===== 3. EFFETS DE SCROLL ANIMÉS =====
const elementsAnimes = document.querySelectorAll(
    '.service-card, #contact .contact-container, #services h2, #contact h2'
);

elementsAnimes.forEach(el => {
    el.classList.add('scroll-animate');
});

const observateur = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

elementsAnimes.forEach(el => observateur.observe(el));

// ===== 4. NAVIGATION ACTIVE AU SCROLL =====
const sections = document.querySelectorAll('section');
const liens = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let positionActuelle = window.scrollY + 100;

    sections.forEach(section => {
        if (
            positionActuelle >= section.offsetTop &&
            positionActuelle < section.offsetTop + section.offsetHeight
        ) {
            liens.forEach(lien => {
                lien.style.color = 'white';
                lien.style.borderBottomColor = 'transparent';
                if (lien.getAttribute('href') === '#' + section.id) {
                    lien.style.color = '#ff6600';
                    lien.style.borderBottomColor = '#ff6600';
                }
            });
        }
    });
});

// ===== 5. SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(ancre => {
    ancre.addEventListener('click', function(e) {
        e.preventDefault();
        const cible = document.querySelector(this.getAttribute('href'));
        if (cible) {
            cible.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log("✅ TechVision - Script chargé avec succès !");