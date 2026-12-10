const passwordToggles = document.querySelectorAll('.password-toggle');

passwordToggles.forEach((passwordToggle) => {
    const passwordInput = document.getElementById(passwordToggle.dataset.passwordTarget);
    const passwordIcon = passwordToggle.querySelector('img');

    passwordToggle.addEventListener('click', () => {
        const isPasswordVisible = passwordInput.type === 'text';
        passwordInput.type = isPasswordVisible ? 'password' : 'text';
        passwordToggle.setAttribute('aria-label',
            isPasswordVisible ? 'Mostrar senha' : 'Ocultar senha');
        passwordIcon.src = isPasswordVisible
            ? '../assets/image/eye-visibility.svg'
            : '../assets/image/eye-visibility-off.svg';
    });
});

const firstAccessForm = document.querySelector('.first-access-form');
const newPassword = document.querySelector('#new-password');
const confirmPassword = document.querySelector('#confirm-password');
const personalEmail = document.querySelector('#personal-email');
const confirmEmail = document.querySelector('#confirm-email');
const collaboratorUsername = document.querySelector('#collaborator-username');
const usernameFromLogin = new URLSearchParams(window.location.search).get('user');

collaboratorUsername.value = usernameFromLogin || 'Usuário corporativo';

firstAccessForm.addEventListener('submit', (event) => {
    const passwordsMatch = newPassword.value === confirmPassword.value;
    const emailsMatch = personalEmail.value === confirmEmail.value;

    confirmPassword.setCustomValidity(passwordsMatch ? '' : 'As senhas precisam ser iguais.');
    confirmEmail.setCustomValidity(emailsMatch ? '' : 'Os e-mails precisam ser iguais.');

    if (!passwordsMatch || !emailsMatch) {
        event.preventDefault();
    } else {
        event.preventDefault();
        window.location.href = './password-reset-success.html';
    }
});

confirmPassword.addEventListener('input', () => {
    confirmPassword.setCustomValidity(
        newPassword.value === confirmPassword.value ? '' : 'As senhas precisam ser iguais.'
    );
});

confirmEmail.addEventListener('input', () => {
    confirmEmail.setCustomValidity(
        personalEmail.value === confirmEmail.value ? '' : 'Os e-mails precisam ser iguais.'
    );
});
