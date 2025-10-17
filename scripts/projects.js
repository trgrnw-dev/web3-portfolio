class ProjectsPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupAnimations();
        this.setupEventListeners();
    }

    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        const projectCards = document.querySelectorAll('.project-card, .bot-card, .technology-category');
        projectCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });

        const statBadges = document.querySelectorAll('.stat-badge');
        statBadges.forEach((badge, index) => {
            badge.style.opacity = '0';
            badge.style.transform = 'scale(0.8)';
            badge.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(badge);
        });
    }

    setupEventListeners() {
        const botButtons = document.querySelectorAll('.bot-button');
        botButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                console.log('Bot button clicked:', e.target.href);
            });
        });

        const techItems = document.querySelectorAll('.technology-item');
        techItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateX(10px)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateX(0)';
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ProjectsPage();
});

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard:', text);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}