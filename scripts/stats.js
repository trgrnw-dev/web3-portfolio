class WalletStats {
    constructor() {
        this.tonPrice = 2.35;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUSDValues();
        
        setInterval(() => {
            this.updateUSDValues();
        }, 60000);
    }

    updateUSDValues() {
        const elements = document.querySelectorAll('[data-ton-amount]');
        elements.forEach(element => {
            const tonAmount = parseFloat(element.getAttribute('data-ton-amount'));
            const usdValue = (tonAmount * this.tonPrice).toFixed(2);
            element.textContent = `≈ $${usdValue}`;
        });
    }

    setupEventListeners() {
        this.setupScrollAnimations();
    }

    setupScrollAnimations() {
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

        const cards = document.querySelectorAll('.metric-card, .chart-card, .stat-item, .nft-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }
}

function copyWalletAddress() {
    const walletAddress = 'UQCB6hzH6AfkV2_CnKfGhMAfQ2As3QGP6Em3OInTLgRuBVJ4';
    
    navigator.clipboard.writeText(walletAddress).then(() => {
        const copyBtn = document.querySelector('.wallet-address__copy');
        const originalText = copyBtn.textContent;
        
        copyBtn.textContent = 'Copied!';
        copyBtn.style.background = 'var(--accent-teal)';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = 'var(--accent-purple)';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy wallet address:', err);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    new WalletStats();
});