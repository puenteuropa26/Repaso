export class LanguageController {
    constructor(selectId, onLanguageChange) {
        this.select = document.getElementById(selectId);
        this.lang = localStorage.getItem('nexus_lang') || 'es';
        this.onLanguageChange = onLanguageChange;
    }

    initialize() {
        if (this.select) {
            this.select.value = this.lang;
            this.select.addEventListener('change', () => {
                this.lang = this.select.value;
                localStorage.setItem('nexus_lang', this.lang);
                this.apply();
                if (this.onLanguageChange) {
                    this.onLanguageChange(this.lang);
                }
            });
        }
        this.apply();
    }

    getLanguage() {
        return this.lang;
    }

    apply() {
        document.documentElement.lang = this.lang;

        document.querySelectorAll('[data-es]').forEach((element) => {
            element.textContent = element.dataset[this.lang];
        });

        document.querySelectorAll('[data-es-placeholder]').forEach((element) => {
            const key = this.lang === 'en' ? 'enPlaceholder' : 'esPlaceholder';
            element.placeholder = element.dataset[key];
        });
    }
}