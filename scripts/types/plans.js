export class Plan {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.price = data.price;
        this.descEs = data.descEs;
        this.descEn = data.descEn;
        this.feature1Es = data.feature1Es;
        this.feature1En = data.feature1En;
        this.feature2Es = data.feature2Es;
        this.feature2En = data.feature2En;
    }

    Render(parent, lang, activePlan, onSelect) {
        const card = document.createElement('article');
        card.className = 'plan-card';

        const desc = lang === 'en' ? this.descEn : this.descEs;
        const f1 = lang === 'en' ? this.feature1En : this.feature1Es;
        const f2 = lang === 'en' ? this.feature2En : this.feature2Es;
        const perMonth = lang === 'en' ? '/mo' : '/mes';
        const isCurrent = activePlan === this.id;
        const btnText = isCurrent
            ? (lang === 'en' ? 'Current plan' : 'Plan actual')
            : (lang === 'en' ? 'Subscribe' : 'Suscribirse');

        card.innerHTML = `
            <h3>${this.name}</h3>
            <p class="plan-price">${this.price} €<small>${perMonth}</small></p>
            <p class="card-desc">${desc}</p>
            <ul class="plan-features">
                <li>✓ ${f1}</li>
                <li>✓ ${f2}</li>
            </ul>
            <button type="button" class="btn btn-primary">${btnText}</button>
        `;

        card.querySelector('button').addEventListener('click', () => onSelect(this));
        parent.appendChild(card);
    }
}