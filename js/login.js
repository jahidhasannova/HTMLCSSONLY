const loginForm = document.querySelector('#login-form');

if (loginForm) {
  const roleRoutes = {
    driver: 'portals/driver/dashboard.html',
    manager: 'portals/manager/pages/overview.html',
    admin: 'portals/admin/pages/overview.html',
  };
  const submitLabel = loginForm.querySelector('[data-role-label]');
  const roleInputs = loginForm.querySelectorAll('input[name="role"]');
  const passwordInput = loginForm.querySelector('#login-password');
  const passwordToggle = loginForm.querySelector('.password-toggle input');
  const passwordToggleLabel = loginForm.querySelector('.password-toggle span');

  roleInputs.forEach((input) => {
    input.addEventListener('change', () => {
      submitLabel.textContent = `Sign in as ${input.labels[0].textContent.trim()}`;
    });
  });

  passwordToggle.addEventListener('change', () => {
    passwordInput.type = passwordToggle.checked ? 'text' : 'password';
    passwordToggleLabel.textContent = passwordToggle.checked ? 'Hide' : 'Show';
    passwordToggle.setAttribute('aria-label', `${passwordToggle.checked ? 'Hide' : 'Show'} password`);
  });

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const selectedRole = loginForm.querySelector('input[name="role"]:checked').value;
    window.location.assign(roleRoutes[selectedRole]);
  });
}
