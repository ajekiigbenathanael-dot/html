const toggleBtn = document.getElementById('toggleBtn');
const password = document.getElementById('password');
const form = document.getElementById('loginForm');
const submitBtn = document.getElementById('submitBtn');

toggleBtn.addEventListener('click', () => {
  password.type = password.type === 'password' ? 'text' : 'password';
  toggleBtn.textContent = password.type === 'password' ? '👁' : '🙈';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.textContent = 'Signing in...';
  submitBtn.disabled = true;
  setTimeout(() => {
    submitBtn.textContent = 'Sign In';
    submitBtn.disabled = false;
  }, 2000);
});