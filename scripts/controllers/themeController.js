export class ThemeController {
    constructor(buttonId) {
        this.button = document.getElementById(buttonId);
        this.isDark = localStorage.getItem('nexus_theme') === 'dark';
    }

    initialize() {
        this.apply();
        if (this.button) {
            this.button.addEventListener('click', () => this.toggle());
        }
    }

    toggle() {
        this.isDark = !this.isDark;
        localStorage.setItem('nexus_theme', this.isDark ? 'dark' : 'light');
        this.apply();
    }

    apply() {
        document.body.classList.toggle('dark', this.isDark);
        if (this.button) {
            this.button.textContent = this.isDark ? '☀️' : '🌙';
        }
    }
}