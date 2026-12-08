export class PaymentController {
    constructor(onPaymentSuccess) {
        this.onPaymentSuccess = onPaymentSuccess;
        this.selectedPlan = null;
        this.lang = 'es';
        this.mount();
    }

    mount() {
        this.backdrop = document.createElement('div');
        this.backdrop.id = 'payment-modal';
        this.backdrop.className = 'modal-backdrop';
        this.backdrop.hidden = true;

        this.backdrop.innerHTML = `
            <div class="modal-box">
                <div class="modal-header">
                    <h2 id="pay-title"></h2>
                    <button type="button" id="pay-close" class="close-btn">✕</button>
                </div>

                <p id="pay-summary" class="payment-summary"></p>

                <form id="pay-form" class="payment-form" novalidate>
                    <div>
                        <label for="pay-name" id="lbl-name"></label>
                        <input id="pay-name" type="text" required>
                    </div>
                    <div>
                        <label for="pay-email" id="lbl-email"></label>
                        <input id="pay-email" type="email" required>
                    </div>
                    <div>
                        <label for="pay-card" id="lbl-card"></label>
                        <input id="pay-card" type="text" maxlength="19" placeholder="4532 8910 2345 6789" required>
                    </div>
                    <div class="payment-row-split">
                        <div>
                            <label for="pay-exp" id="lbl-exp"></label>
                            <input id="pay-exp" type="text" maxlength="5" placeholder="08/29" required>
                        </div>
                        <div>
                            <label for="pay-cvv">CVV</label>
                            <input id="pay-cvv" type="password" maxlength="3" placeholder="123" required>
                        </div>
                    </div>
                    <p id="pay-error" class="form-error"></p>
                    <button type="submit" id="pay-submit" class="btn btn-primary"></button>
                </form>

                <div id="pay-success" class="payment-success" hidden>
                    <h3 id="pay-ok-title"></h3>
                    <p id="pay-ok-desc" class="card-meta"></p>
                    <button type="button" id="pay-done" class="btn btn-primary"></button>
                </div>
            </div>
        `;

        document.body.appendChild(this.backdrop);
        this.bindEvents();
    }

    bindEvents() {
        this.backdrop.querySelector('#pay-close').addEventListener('click', () => this.close());
        this.backdrop.querySelector('#pay-done').addEventListener('click', () => this.close());
        this.backdrop.addEventListener('click', (event) => {
            if (event.target === this.backdrop) {
                this.close();
            }
        });

        this.backdrop.querySelector('#pay-form').addEventListener('submit', (event) => {
            event.preventDefault();
            this.handleSubmit();
        });
    }

    open(plan, lang) {
        this.selectedPlan = plan;
        this.lang = lang;

        const isEnglish = lang === 'en';
        this.backdrop.querySelector('#pay-title').textContent = isEnglish ? 'Payment simulation' : 'Simulación de pago';
        this.backdrop.querySelector('#pay-summary').textContent = `${plan.name} — ${plan.price} €${isEnglish ? '/mo' : '/mes'}`;
        this.backdrop.querySelector('#lbl-name').textContent = isEnglish ? 'Full name' : 'Nombre completo';
        this.backdrop.querySelector('#lbl-email').textContent = isEnglish ? 'Email' : 'Correo electrónico';
        this.backdrop.querySelector('#lbl-card').textContent = isEnglish ? 'Card number (16 digits)' : 'Número de tarjeta (16 dígitos)';
        this.backdrop.querySelector('#lbl-exp').textContent = isEnglish ? 'Expiry (MM/YY)' : 'Caducidad (MM/AA)';
        this.backdrop.querySelector('#pay-submit').textContent = isEnglish ? 'Confirm payment' : 'Confirmar pago';
        this.backdrop.querySelector('#pay-ok-title').textContent = isEnglish ? 'Subscription activated!' : '¡Suscripción activada!';
        this.backdrop.querySelector('#pay-ok-desc').textContent = isEnglish
            ? `Your ${plan.name} pass is now active.`
            : `Tu plan ${plan.name} ya está activo.`;
        this.backdrop.querySelector('#pay-done').textContent = isEnglish ? 'Close' : 'Cerrar';

        this.backdrop.querySelector('#pay-form').reset();
        this.backdrop.querySelector('#pay-error').textContent = '';
        this.backdrop.querySelector('#pay-form').hidden = false;
        this.backdrop.querySelector('#pay-success').hidden = true;
        this.backdrop.hidden = false;
    }

    close() {
        this.backdrop.hidden = true;
    }

    handleSubmit() {
        const isEnglish = this.lang === 'en';
        const name = this.backdrop.querySelector('#pay-name').value.trim();
        const email = this.backdrop.querySelector('#pay-email').value.trim();
        const card = this.backdrop.querySelector('#pay-card').value.replace(/\s+/g, '');
        const expiry = this.backdrop.querySelector('#pay-exp').value.trim();
        const cvv = this.backdrop.querySelector('#pay-cvv').value.trim();
        const errorElement = this.backdrop.querySelector('#pay-error');

        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const validCard = /^\d{16}$/.test(card);
        const validExpiry = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
        const validCvv = /^\d{3}$/.test(cvv);

        if (name.length < 2 || !validEmail || !validCard || !validExpiry || !validCvv) {
            errorElement.textContent = isEnglish
                ? 'Please fill in all fields correctly (valid email, 16-digit card, MM/YY, 3-digit CVV).'
                : 'Rellena todos los datos correctamente (correo válido, 16 dígitos, MM/AA y CVV de 3 dígitos).';
            return;
        }

        localStorage.setItem('nexus_plan', this.selectedPlan.id);
        this.backdrop.querySelector('#pay-form').hidden = true;
        this.backdrop.querySelector('#pay-success').hidden = false;

        if (this.onPaymentSuccess) {
            this.onPaymentSuccess(this.selectedPlan.id);
        }
    }
}