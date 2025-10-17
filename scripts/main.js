class Web3Portfolio {
    constructor() {
        this.giftsContainer = document.getElementById('gifts-container');
        this.cryptoAPI = new CryptoAPI();
        this.init();
    }

    async init() {
        this.renderGifts();
        this.setupEventListeners();
        await this.updateCryptoStats();
        
        setInterval(() => {
            this.updateCryptoStats();
        }, 60000);
    }

    async updateCryptoStats() {
        await this.cryptoAPI.updateCryptoWidget();
    }

renderGifts() {
    if (!this.giftsContainer) return;

    if (nftGifts.length === 0) {
        this.giftsContainer.innerHTML = '<div class="nft-gifts__empty">No gifts yet</div>';
        return;
    }

    const statsHTML = `
        <div class="nft-gifts__stats">
            <div class="nft-gifts__stat">
                <div class="nft-gifts__stat-value">${nftGifts.length}</div>
                <div class="nft-gifts__stat-label">Total Gifts</div>
            </div>
            <div class="nft-gifts__stat">
                <div class="nft-gifts__stat-value">${totalCollectionValue}</div>
                <div class="nft-gifts__stat-label">Collection Value</div>
            </div>
        </div>
    `;

    const giftsHTML = nftGifts.map(gift => `
        <div class="nft-gift-card" data-gift-id="${gift.id}">
            <div class="nft-gift-card__header">
                <h3 class="nft-gift-card__title">${gift.name}</h3>
                <span class="nft-gift-card__rarity nft-gift-card__rarity_${gift.rarity}">
                    ${gift.rarity}
                </span>
            </div>
            
            <div class="nft-gift-card__image-container">
                <img 
                    src="${gift.image}"
                    alt="${gift.name}"
                    class="nft-gift-card__image"
                    loading="lazy"
                >
            </div>
            
            <div class="nft-gift-card__attributes">
                <div class="nft-gift-card__attribute">
                    <span class="nft-gift-card__attribute-label">Модель:</span>
                    <span class="nft-gift-card__attribute-value">${gift.attributes.model}</span>
                </div>
                <div class="nft-gift-card__attribute">
                    <span class="nft-gift-card__attribute-label">Фон:</span>
                    <span class="nft-gift-card__attribute-value">${gift.attributes.background}</span>
                </div>
                <div class="nft-gift-card__attribute">
                    <span class="nft-gift-card__attribute-label">Узор:</span>
                    <span class="nft-gift-card__attribute-value">${gift.attributes.pattern}</span>
                </div>
            </div>
            
            <div class="nft-gift-card__value">
                <div class="nft-gift-card__value-label">Ценность</div>
                <div class="nft-gift-card__value-amount">${gift.attributes.value}</div>
            </div>
        </div>
    `).join('');

    this.giftsContainer.innerHTML = `
        ${statsHTML}
        <div class="nft-gifts__grid">
            ${giftsHTML}
        </div>
    `;
}

    setupGifControls() {
        const gifContainers = document.querySelectorAll('.nft-gift-card__gif-container');
        
        gifContainers.forEach(container => {
            const gif = container.querySelector('.nft-gift-card__gif');
            const playBtn = container.querySelector('.nft-gift-card__play-btn');
            
            playBtn.addEventListener('click', () => {
                this.playGifOnce(gif, playBtn);
            });
        });
    }

    playGifOnce(gif, playBtn) {
        const originalGif = gif.getAttribute('data-gif-original');
        const duration = parseInt(gif.getAttribute('data-duration')) || 3000;
        
        if (originalGif) {
            gif.src = originalGif;
            playBtn.style.display = 'none';
            
            setTimeout(() => {
                const staticSrc = gif.getAttribute('src').replace('.gif', '-static.jpg') || gif.getAttribute('data-gif-original').replace('.gif', '-static.jpg');
                gif.src = staticSrc;
                playBtn.style.display = 'block';
            }, duration);
        }
    }

    setupEventListeners() {
        const connectBtn = document.querySelector('.hero__connect-btn');
        if (connectBtn) {
            connectBtn.addEventListener('click', (e) => {
                console.log('TON wallet link clicked');
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Web3Portfolio();
});