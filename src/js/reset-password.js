const passwordToggles = document.querySelectorAll('.password-toggle');

passwordToggles.forEach((passwordToggle) => {
    const passwordId = passwordToggle.dataset.passwordTarget;
    const passwordInput = document.getElementById(passwordId);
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

const resetForm = document.querySelector('form');
const newPassword = document.querySelector('#new-password');
const confirmPassword = document.querySelector('#confirm-password');

resetForm.addEventListener('submit', (event) => {
    if (newPassword.value !== confirmPassword.value) {
        event.preventDefault();
        confirmPassword.setCustomValidity('As senhas precisam ser iguais.');
    } else {
        confirmPassword.setCustomValidity('');
        event.preventDefault();
        window.location.href = './password-reset-success.html';
    }
});

confirmPassword.addEventListener('input', () => {
    confirmPassword.setCustomValidity(
        newPassword.value === confirmPassword.value
            ? ''
            : 'As senhas precisam ser iguais.'
    );
});
