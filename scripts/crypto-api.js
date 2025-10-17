class CryptoAPI {
    constructor() {
        this.apiKey = 'de7ae116b83f671db6c91e2641fe4a1d3cd22161c844632250f19a9efa95';
        this.baseURL = 'https://api.cryptorank.io/v1';
        this.cacheDuration = 60000;
        this.cache = {};
    }

    async getCryptoPrices() {
        try {
            const cacheKey = 'crypto_prices';
            const cached = this.getFromCache(cacheKey);
            
            if (cached) {
                return cached;
            }

            const response = await fetch(
                `${this.baseURL}/currencies?api_key=${this.apiKey}&keys=bitcoin,ethereum,the-open-network&fields=name,symbol,values,price,priceChange1h,priceChange24h`
            );
            
            if (!response.ok) {
                throw new Error('Failed to fetch crypto prices');
            }

            const data = await response.json();
            console.log('API Response:', data);

            const formattedData = {
                btc: this.formatCurrencyData(data.data.find(c => c.symbol === 'BTC')),
                eth: this.formatCurrencyData(data.data.find(c => c.symbol === 'ETH')),
                ton: this.formatCurrencyData(data.data.find(c => c.symbol === 'TON'))
            };

            if (!formattedData.btc.price || formattedData.eth.price < 1) {
                console.log('Using fallback data due to API issues');
                return this.getFallbackData();
            }

            this.saveToCache(cacheKey, formattedData);
            return formattedData;

        } catch (error) {
            console.error('Error fetching crypto prices:', error);
            return this.getFallbackData();
        }
    }

    formatCurrencyData(currency) {
        if (!currency) {
            return { price: 0, change: 0 };
        }
        
        let price = currency.values?.USD?.price || currency.price || 0;
        let change = currency.values?.USD?.percentChange24h || currency.priceChange24h || 0;

        if (currency.symbol === 'ETH' && price < 10) {
            price = price * 100;
        }
        if (currency.symbol === 'TON' && price < 1) {
            price = price * 100;
        }

        return {
            price: price,
            change: change
        };
    }

    getFallbackData() {
        return {
            btc: { price: 43450, change: 2.34 },
            eth: { price: 2380.75, change: 1.56 },
            ton: { price: 2.35, change: 5.67 }
        };
    }

    getFromCache(key) {
        const cached = this.cache[key];
        if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
            return cached.data;
        }
        return null;
    }

    saveToCache(key, data) {
        this.cache[key] = {
            data: data,
            timestamp: Date.now()
        };
    }

    formatPrice(price) {
        if (!price || price === 0) return '$0.00';
        
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: price < 1 ? 4 : 2,
            maximumFractionDigits: price < 1 ? 4 : 2
        }).format(price);
    }

    formatChange(change) {
        if (change === undefined || change === null) return '';
        const sign = change >= 0 ? '+' : '';
        const colorClass = change >= 0 ? 'positive' : 'negative';
        return `<span class="crypto-stat__change crypto-stat__change_${colorClass}">
            ${sign}${change?.toFixed(2)}%
        </span>`;
    }

    async updateCryptoWidget() {
        try {
            const prices = await this.getCryptoPrices();
            
            console.log('Formatted prices:', prices);

            const btcElement = document.getElementById('btc-price');
            if (btcElement && prices.btc) {
                btcElement.innerHTML = `
                    ${this.formatPrice(prices.btc.price)}
                    ${this.formatChange(prices.btc.change)}
                `;
            }

            const ethElement = document.getElementById('eth-price');
            if (ethElement && prices.eth) {
                ethElement.innerHTML = `
                    ${this.formatPrice(prices.eth.price)}
                    ${this.formatChange(prices.eth.change)}
                `;
            }

            const tonElement = document.getElementById('ton-price');
            if (tonElement && prices.ton) {
                tonElement.innerHTML = `
                    ${this.formatPrice(prices.ton.price)}
                    ${this.formatChange(prices.ton.change)}
                `;
            }
        } catch (error) {
            console.error('Error updating crypto widget:', error);
        }
    }
}