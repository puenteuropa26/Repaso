export class Game {
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.genre = data.genre;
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

    getGenre(lang) {
        return lang === 'en' ? this.genreEn : this.genreEs;
    }

    getDescription(lang) {
        return lang === 'en' ? this.descriptionEn : this.descriptionEs;
    }

    matchesFilter(searchText, selectedGenre) {
        const matchesTitle = this.title.toLowerCase().includes(searchText.toLowerCase());
        const matchesGenre = selectedGenre === 'all' || this.genre === selectedGenre;
        return matchesTitle && matchesGenre;
    }

    isUnlockedBy(activePlan) {
        const tierLevels = { starter: 1, pro: 2, ultimate: 3 };
        const userLevel = tierLevels[activePlan] || 0;
        const gameLevel = tierLevels[this.tier] || 1;
        return userLevel >= gameLevel;
    }
}