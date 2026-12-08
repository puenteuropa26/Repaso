export class ThemeManager {
    constructor(buttonId) {
        this.button = document.getElementById(buttonId);
        this.isDark = localStorage.getItem('nexus_theme') === 'dark';
    }

    Init() {
        this.Apply();
        if (this.button) {
            this.button.addEventListener('click', () => this.Toggle());
        }
    }

    Toggle() {
        this.isDark = !this.isDark;
        localStorage.setItem('nexus_theme', this.isDark ? 'dark' : 'light');
        this.Apply();
    }

    Apply() {
        document.body.classList.toggle('dark', this.isDark);
        if (this.button) {
            this.button.textContent = this.isDark ? '☀️' : '🌙';
        }
    }
}