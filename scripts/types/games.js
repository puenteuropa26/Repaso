export class Game {
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.genreEs = data.genreEs;
        this.genreEn = data.genreEn;
        this.platform = data.platform;
        this.year = data.year;
        this.rating = data.rating;
        this.tier = data.tier;
        this.featured = data.featured;
        this.descriptionEs = data.descriptionEs;
        this.descriptionEn = data.descriptionEn;
    }

    Matches(search, genre) {
        const matchText = this.title.toLowerCase().includes(search.toLowerCase());
        const matchGenre = genre === 'all' || this.genreEs === genre;
        return matchText && matchGenre;
    }

    IsUnlocked(activePlan) {
        const levels = { starter: 1, pro: 2, ultimate: 3 };
        const userLevel = levels[activePlan] || 0;
        const gameLevel = levels[this.tier.toLowerCase()] || 1;
        return userLevel >= gameLevel;
    }

    Render(parent, lang, activePlan) {
        const card = document.createElement('article');
        card.className = 'card';

        const genre = lang === 'en' ? this.genreEn : this.genreEs;
        const desc = lang === 'en' ? this.descriptionEn : this.descriptionEs;
        const unlocked = this.IsUnlocked(activePlan);

        const buttonText = unlocked
            ? (lang === 'en' ? 'Play now' : 'Jugar ahora')
            : (lang === 'en' ? `Requires ${this.tier}` : `Requiere ${this.tier}`);

        card.innerHTML = `
            <div class="card-top">
                <span class="tier-badge tier-${this.tier.toLowerCase()}">${this.tier}</span>
                <span>★ ${this.rating}</span>
            </div>
            <h3>${this.title}</h3>
            <p class="card-meta">${genre} • ${this.platform} • ${this.year}</p>
            <p class="card-desc">${desc}</p>
            <button type="button" class="btn ${unlocked ? 'btn-primary' : 'btn-secondary'}">${buttonText}</button>
        `;

        card.querySelector('button').addEventListener('click', () => {
            if (unlocked) {
                alert(lang === 'en' ? `Launching ${this.title}...` : `Iniciando ${this.title}...`);
            } else {
                window.location.href = 'pricing.html';
            }
        });

        parent.appendChild(card);
    }
}