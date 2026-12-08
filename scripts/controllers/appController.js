import { Game } from '../types/game.js';
import { Plan } from '../types/plan.js';
import { ThemeController } from './themeController.js';
import { LanguageController } from './languageController.js';
import { PaymentController } from './paymentController.js';

export class AppController {
    constructor() {
        this.page = document.body.dataset.page;
        this.basePath = document.body.dataset.basePath || '';
        this.games = [];
        this.plans = [];
        this.activePlan = localStorage.getItem('nexus_plan') || null;

        this.themeController = new ThemeController('theme-btn');
        this.languageController = new LanguageController('lang-select', () => this.renderPage());
        this.paymentController = new PaymentController((planId) => {
            this.activePlan = planId;
            this.renderPage();
        });
    }

    async initialize() {
        this.themeController.initialize();
        this.languageController.initialize();

        const [gamesResponse, plansResponse] = await Promise.all([
            fetch(`${this.basePath}data/games.json`),
            fetch(`${this.basePath}data/plans.json`)
        ]);

        const gamesData = await gamesResponse.json();
        const plansData = await plansResponse.json();

        this.games = gamesData.map((item) => new Game(item));
        this.plans = plansData.map((item) => new Plan(item));

        this.setupCatalogFilters();
        this.renderPage();
    }

    setupCatalogFilters() {
        const searchInput = document.getElementById('search-input');
        const genreFilter = document.getElementById('genre-filter');

        if (searchInput) {
            searchInput.addEventListener('input', () => this.renderCatalog());
        }
        if (genreFilter) {
            genreFilter.addEventListener('change', () => this.renderCatalog());
        }
    }

    renderPage() {
        this.updateHeaderBadge();

        if (this.page === 'home') this.renderHome();
        if (this.page === 'catalog') this.renderCatalog();
        if (this.page === 'pricing') this.renderPricing();
    }

    updateHeaderBadge() {
        const badge = document.getElementById('active-plan-badge');
        if (!badge) return;

        if (!this.activePlan) {
            badge.hidden = true;
            return;
        }

        const label = this.languageController.getLanguage() === 'en' ? 'Active' : 'Plan';
        badge.textContent = `${label}: ${this.activePlan.toUpperCase()}`;
        badge.hidden = false;
    }

    renderHome() {
        const holder = document.getElementById('featured-games');
        if (!holder) return;

        holder.innerHTML = '';
        this.games
            .filter((game) => game.featured)
            .forEach((game) => holder.appendChild(this.createGameCard(game)));
    }

    renderCatalog() {
        const holder = document.getElementById('catalog-games');
        if (!holder) return;

        const searchText = document.getElementById('search-input')?.value || '';
        const selectedGenre = document.getElementById('genre-filter')?.value || 'all';

        holder.innerHTML = '';
        this.games
            .filter((game) => game.matchesFilter(searchText, selectedGenre))
            .forEach((game) => holder.appendChild(this.createGameCard(game)));
    }

    renderPricing() {
        const holder = document.getElementById('plans-container');
        if (!holder) return;

        holder.innerHTML = '';
        this.plans.forEach((plan) => holder.appendChild(this.createPlanCard(plan)));
    }

    createGameCard(game) {
        const lang = this.languageController.getLanguage();
        const isUnlocked = game.isUnlockedBy(this.activePlan);
        const card = document.createElement('article');
        card.className = 'card';

        const buttonText = isUnlocked
            ? (lang === 'en' ? 'Play now' : 'Jugar ahora')
            : (lang === 'en' ? `Requires ${game.tier.toUpperCase()}` : `Requiere ${game.tier.toUpperCase()}`);

        card.innerHTML = `
            <div class="card-top">
                <span class="tier-badge tier-${game.tier}">${game.tier}</span>
                <span>★ ${game.rating}</span>
            </div>
            <h3>${game.title}</h3>
            <p class="card-meta">${game.getGenre(lang)} • ${game.platform} • ${game.year}</p>
            <p class="card-desc">${game.getDescription(lang)}</p>
            <button type="button" class="btn ${isUnlocked ? 'btn-primary' : 'btn-secondary'}">${buttonText}</button>
        `;

        card.querySelector('button').addEventListener('click', () => {
            if (isUnlocked) {
                alert(lang === 'en' ? `Launching ${game.title}...` : `Iniciando ${game.title}...`);
            } else {
                window.location.href = `${this.basePath}pricing/index.html`;
            }
        });

        return card;
    }

    createPlanCard(plan) {
        const lang = this.languageController.getLanguage();
        const features = plan.getFeatures(lang);
        const isCurrent = this.activePlan === plan.id;
        const perMonth = lang === 'en' ? '/mo' : '/mes';
        const buttonText = isCurrent
            ? (lang === 'en' ? 'Current plan' : 'Plan actual')
            : (lang === 'en' ? 'Subscribe' : 'Suscribirse');

        const card = document.createElement('article');
        card.className = 'plan-card';

        card.innerHTML = `
            <h3>${plan.name}</h3>
            <p class="plan-price">${plan.price} €<small>${perMonth}</small></p>
            <p class="card-desc">${plan.getDescription(lang)}</p>
            <ul class="plan-features">
                <li>✓ ${features[0]}</li>
                <li>✓ ${features[1]}</li>
            </ul>
            <button type="button" class="btn btn-primary">${buttonText}</button>
        `;

        card.querySelector('button').addEventListener('click', () => {
            this.paymentController.open(plan, lang);
        });

        return card;
    }
}