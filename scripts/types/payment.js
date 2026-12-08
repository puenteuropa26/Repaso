export class PaymentModal {
    constructor(onSuccess) {
        this.onSuccess = onSuccess;
        this.selectedPlan = null;
        this.lang = 'es';
        this.Mount();
    }

    Mount() {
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

                <p id="pay-summary" class="card-meta" style="margin-bottom: 12px;"></p>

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
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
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
        this.BindEvents();
    }

    BindEvents() {
        this.backdrop.querySelector('#pay-close').addEventListener('click', () => this.Close());
        this.backdrop.querySelector('#pay-done').addEventListener('click', () => this.Close());
        this.backdrop.addEventListener('click', (e) => {
            if (e.target === this.backdrop) this.Close();
        });

        this.backdrop.querySelector('#pay-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.HandleSubmit();
        });
    }

    Open(plan, lang) {
        this.selectedPlan = plan;
        this.lang = lang;

        const en = lang === 'en';
        this.backdrop.querySelector('#pay-title').textContent = en ? 'Payment simulation' : 'Simulación de pago';
        this.backdrop.querySelector('#pay-summary').textContent = `${plan.name} — ${plan.price} €${en ? '/mo' : '/mes'}`;
        this.backdrop.querySelector('#lbl-name').textContent = en ? 'Full name' : 'Nombre completo';
        this.backdrop.querySelector('#lbl-email').textContent = en ? 'Email' : 'Correo electrónico';
        this.backdrop.querySelector('#lbl-card').textContent = en ? 'Card number (16 digits)' : 'Número de tarjeta (16 dígitos)';
        this.backdrop.querySelector('#lbl-exp').textContent = en ? 'Expiry (MM/YY)' : 'Caducidad (MM/AA)';
        this.backdrop.querySelector('#pay-submit').textContent = en ? 'Confirm payment' : 'Confirmar pago';
        this.backdrop.querySelector('#pay-ok-title').textContent = en ? 'Subscription activated!' : '¡Suscripción activada!';
        this.backdrop.querySelector('#pay-ok-desc').textContent = en
            ? `Your ${plan.name} pass is now active.`
            : `Tu plan ${plan.name} ya está activo.`;
        this.backdrop.querySelector('#pay-done').textContent = en ? 'Close' : 'Cerrar';

        this.backdrop.querySelector('#pay-form').reset();
        this.backdrop.querySelector('#pay-error').textContent = '';
        this.backdrop.querySelector('#pay-form').hidden = false;
        this.backdrop.querySelector('#pay-success').hidden = true;
        this.backdrop.hidden = false;
    }

    Close() {
        this.backdrop.hidden = true;
    }

    HandleSubmit() {
        const en = this.lang === 'en';
        const name = this.backdrop.querySelector('#pay-name').value.trim();
        const email = this.backdrop.querySelector('#pay-email').value.trim();
        const card = this.backdrop.querySelector('#pay-card').value.replace(/\s+/g, '');
        const exp = this.backdrop.querySelector('#pay-exp').value.trim();
        const cvv = this.backdrop.querySelector('#pay-cvv').value.trim();
        const errorEl = this.backdrop.querySelector('#pay-error');

        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const validCard = /^\d{16}$/.test(card);
        const validExp = /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp);
        const validCvv = /^\d{3}$/.test(cvv);

        if (name.length < 2 || !validEmail || !validCard || !validExp || !validCvv) {
            errorEl.textContent = en
                ? 'Please fill in all fields correctly (valid email, 16-digit card, MM/YY, 3-digit CVV).'
                : 'Rellena todos los datos correctamente (correo válido, 16 dígitos, MM/AA y CVV de 3 dígitos).';
            return;
        }

        localStorage.setItem('nexus_plan', this.selectedPlan.id);
        this.backdrop.querySelector('#pay-form').hidden = true;
        this.backdrop.querySelector('#pay-success').hidden = false;

        if (this.onSuccess) {
            this.onSuccess(this.selectedPlan.id);
        }
    }
}