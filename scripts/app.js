import { Game } from './types/games.js';
import { Plan } from './types/plans.js';
import { ThemeManager } from './types/theme.js';
import { LanguageManager } from './types/language.js';
import { PaymentModal } from './types/payment.js';

class Main {
    constructor() {
        this.page = document.body.dataset.page;
        this.games = [];
        this.plans = [];
        this.activePlan = localStorage.getItem('nexus_plan') || null;

        this.theme = new ThemeManager('theme-btn');
        this.language = new LanguageManager('lang-select', () => this.RenderPage());
        this.payment = new PaymentModal((planId) => {
            this.activePlan = planId;
            this.RenderPage();
        });
    }

    async Initialize() {
        this.theme.Init();
        this.language.Init();

        const [gamesRes, plansRes] = await Promise.all([
            fetch('./data/games.json'),
            fetch('./data/plans.json')
        ]);

        const gamesData = await gamesRes.json();
        const plansData = await plansRes.json();

        this.games = gamesData.map((item) => new Game(item));
        this.plans = plansData.map((item) => new Plan(item));

        this.SetupCatalogFilters();
        this.RenderPage();
    }

    SetupCatalogFilters() {
        const searchInput = document.getElementById('search-input');
        const genreFilter = document.getElementById('genre-filter');

        if (searchInput) {
            searchInput.addEventListener('input', () => this.RenderCatalog());
        }
        if (genreFilter) {
            genreFilter.addEventListener('change', () => this.RenderCatalog());
        }
    }

    RenderPage() {
        this.UpdateHeaderBadge();

        if (this.page === 'home') this.RenderHome();
        if (this.page === 'catalog') this.RenderCatalog();
        if (this.page === 'pricing') this.RenderPricing();
    }

    UpdateHeaderBadge() {
        const badge = document.getElementById('active-plan-badge');
        if (!badge) return;

        if (!this.activePlan) {
            badge.hidden = true;
            return;
        }

        const label = this.language.lang === 'en' ? 'Active' : 'Plan';
        badge.textContent = `${label}: ${this.activePlan.toUpperCase()}`;
        badge.hidden = false;
    }

    RenderHome() {
        const holder = document.getElementById('featured-games');
        if (!holder) return;

        holder.innerHTML = '';
        this.games
            .filter((game) => game.featured)
            .forEach((game) => game.Render(holder, this.language.lang, this.activePlan));
    }

    RenderCatalog() {
        const holder = document.getElementById('catalog-games');
        if (!holder) return;

        const search = document.getElementById('search-input')?.value || '';
        const genre = document.getElementById('genre-filter')?.value || 'all';

        holder.innerHTML = '';
        this.games
            .filter((game) => game.Matches(search, genre))
            .forEach((game) => game.Render(holder, this.language.lang, this.activePlan));
    }

    RenderPricing() {
        const holder = document.getElementById('plans-container');
        if (!holder) return;

        holder.innerHTML = '';
        this.plans.forEach((plan) => {
            plan.Render(holder, this.language.lang, this.activePlan, (selectedPlan) => {
                this.payment.Open(selectedPlan, this.language.lang);
            });
        });
    }
}

const app = new Main();
app.Initialize();