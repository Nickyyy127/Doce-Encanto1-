document.addEventListener('DOMContentLoaded', () => {
    const toggleButtons = Array.from(document.querySelectorAll('.toggle-btn'));
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authMessage = document.getElementById('authMessage');
    const contactForm = document.getElementById('contactForm');
    const contactMessage = document.getElementById('contactMessage');
    const contactWhatsappBtn = document.getElementById('contactWhatsappBtn');

    function showMessage(element, text, type = 'info') {
        if (!element) return;
        element.textContent = text;
        element.className = `form-message ${type}`;
    }

    function validateEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function switchAuthForm(formName) {
        if (!toggleButtons.length || !loginForm || !registerForm) return;
        toggleButtons.forEach(button => {
            const target = button.dataset.form;
            button.classList.toggle('active', target === formName);
        });
        loginForm.classList.toggle('active', formName === 'login');
        registerForm.classList.toggle('active', formName === 'register');
        showMessage(authMessage, '');
    }

    if (toggleButtons.length) {
        toggleButtons.forEach(button => {
            button.addEventListener('click', () => {
                switchAuthForm(button.dataset.form);
            });
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', event => {
            event.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();

            if (!validateEmail(email)) {
                showMessage(authMessage, 'Digite um e-mail válido.', 'error');
                return;
            }
            if (password.length < 6) {
                showMessage(authMessage, 'A senha precisa ter no mínimo 6 caracteres.', 'error');
                return;
            }

            showMessage(authMessage, 'Acesso concedido! Em breve você será direcionado ao seu histórico.', 'success');
            loginForm.reset();
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', event => {
            event.preventDefault();
            const name = document.getElementById('registerName').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const password = document.getElementById('registerPassword').value.trim();

            if (!name) {
                showMessage(authMessage, 'Informe o seu nome completo.', 'error');
                return;
            }
            if (!validateEmail(email)) {
                showMessage(authMessage, 'Digite um e-mail válido.', 'error');
                return;
            }
            if (password.length < 6) {
                showMessage(authMessage, 'A senha precisa ter no mínimo 6 caracteres.', 'error');
                return;
            }

            showMessage(authMessage, 'Conta criada com sucesso! Agora você pode entrar.', 'success');
            registerForm.reset();
            switchAuthForm('login');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', event => {
            event.preventDefault();
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessageText').value.trim();

            if (!name || !email || !message) {
                showMessage(contactMessage, 'Preencha todos os campos antes de enviar.', 'error');
                return;
            }
            if (!validateEmail(email)) {
                showMessage(contactMessage, 'Por favor, use um e-mail válido.', 'error');
                return;
            }

            showMessage(contactMessage, 'Mensagem enviada! Em breve entraremos em contato.', 'success');
            contactForm.reset();
        });
    }

    if (contactWhatsappBtn) {
        contactWhatsappBtn.addEventListener('click', () => {
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessageText').value.trim();

            if (!name || !email || !message) {
                showMessage(contactMessage, 'Preencha todos os campos para enviar pelo WhatsApp.', 'error');
                return;
            }
            if (!validateEmail(email)) {
                showMessage(contactMessage, 'Por favor, use um e-mail válido.', 'error');
                return;
            }

            const text = encodeURIComponent(`Olá, meu nome é ${name}. Meu e-mail é ${email}. Gostaria de dizer: ${message}`);
            window.open(`https://wa.me/5511999999999?text=${text}`, '_blank');
        });
    }

    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        reveals.forEach(element => observer.observe(element));
    }
});
