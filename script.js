document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burgerBtn');
    const nav = document.getElementById('mainNav');
    if (burger && nav) {
        burger.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.classList.toggle('active');
        });
        document.addEventListener('click', function(event) {
            if (!nav.contains(event.target) && !burger.contains(event.target) && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    }

    const loginModal = document.getElementById('loginModal');
    const regModal = document.getElementById('regModal');
    const loginBtn = document.getElementById('loginBtn');
    const regBtn = document.getElementById('regBtn');
    const heroRegBtn = document.getElementById('heroRegBtn');
    const closeBtns = document.querySelectorAll('.modal__close');

    function openModal(modal) { if(modal) modal.style.display = 'flex'; }
    function closeModal(modal) { if(modal) modal.style.display = 'none'; }

    if (loginBtn) loginBtn.onclick = () => openModal(loginModal);
    if (regBtn) regBtn.onclick = () => openModal(regModal);
    if (heroRegBtn) heroRegBtn.onclick = () => openModal(regModal);
    closeBtns.forEach(btn => {
        btn.onclick = function() {
            closeModal(loginModal);
            closeModal(regModal);
        };
    });
    window.onclick = function(e) {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === regModal) closeModal(regModal);
    };

    const toTop = document.getElementById('toTopBtn');
    if (toTop) {
        toTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function validateForm(form, errorDivId) {
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;
        let errorMsg = '';

        for (let input of inputs) {
            if (!input.value.trim()) {
                errorMsg = 'Заполните все обязательные поля';
                isValid = false;
                break;
            }
            if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
                errorMsg = 'Введите корректный email';
                isValid = false;
                break;
            }
            if (input.type === 'password' && input.value.length < 6) {
                errorMsg = 'Пароль должен быть не менее 6 символов';
                isValid = false;
                break;
            }
            if (input.pattern && input.value && !new RegExp(input.pattern).test(input.value)) {
                errorMsg = input.title || 'Некорректное значение';
                isValid = false;
                break;
            }
        }

        if (isValid) {
            const agreeCheckbox = form.querySelector('#agreeCheckbox');
            if (agreeCheckbox && !agreeCheckbox.checked) {
                errorMsg = 'Необходимо согласие на обработку персональных данных';
                isValid = false;
            }
        }

        const errorDiv = document.getElementById(errorDivId);
        if (errorDiv) {
            errorDiv.textContent = errorMsg;
        }
        return isValid;
    }

    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('regForm');
    if (loginForm) {
        loginForm.onsubmit = function(e) {
            e.preventDefault();
            if (validateForm(loginForm, 'loginError')) {
                alert('Демо-вход выполнен (в реальном проекте — отправка на сервер)');
                closeModal(loginModal);
                loginForm.reset();
                document.getElementById('loginError').textContent = '';
            }
        };
    }
    if (regForm) {
        regForm.onsubmit = function(e) {
            e.preventDefault();
            if (validateForm(regForm, 'regError')) {
                alert('Демо-регистрация выполнена');
                closeModal(regModal);
                regForm.reset();
                document.getElementById('regError').textContent = '';
            }
        };
    }
});