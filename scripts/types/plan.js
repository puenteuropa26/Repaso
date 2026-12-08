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

    getDescription(lang) {
        return lang === 'en' ? this.descEn : this.descEs;
    }

    getFeatures(lang) {
        return lang === 'en'
            ? [this.feature1En, this.feature2En]
            : [this.feature1Es, this.feature2Es];
    }
}