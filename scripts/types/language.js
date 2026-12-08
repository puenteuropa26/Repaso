export class LanguageManager {
    constructor(selectId, onChange) {
        this.select = document.getElementById(selectId);
        this.lang = localStorage.getItem('nexus_lang') || 'es';
        this.onChange = onChange;
    }

    Init() {
        if (this.select) {
            this.select.value = this.lang;
            this.select.addEventListener('change', () => {
                this.lang = this.select.value;
                localStorage.setItem('nexus_lang', this.lang);
                this.Apply();
                if (this.onChange) this.onChange(this.lang);
            });
        }
        this.Apply();
    }

    Apply() {
        document.documentElement.lang = this.lang;

        document.querySelectorAll('[data-es]').forEach((el) => {
            el.textContent = el.dataset[this.lang];
        });

        document.querySelectorAll('[data-es-placeholder]').forEach((el) => {
            const key = this.lang === 'en' ? 'enPlaceholder' : 'esPlaceholder';
            el.placeholder = el.dataset[key];
        });
    }
}