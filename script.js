const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailMsg = document.getElementById('emailMsg');
const passwordMsg = document.getElementById('passwordMsg');
const form = document.getElementById('signupForm');

function validateEmail() {
  const value = emailInput.value;
  if (value.length > 3 && value.includes('@') && value.includes('.')) {
    emailMsg.textContent = 'All good to go';
    emailMsg.className = 'message success';
    return true;
  } else {
    emailMsg.textContent = 'Invalid email';
    emailMsg.className = 'message error';
    return false;
  }
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length > 8) {
    passwordMsg.textContent = 'All good to go';
    passwordMsg.className = 'message success';
    return true;
  } else {
    passwordMsg.textContent = 'Password must be > 8 characters';
    passwordMsg.className = 'message error';
    return false;
  }
}

emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isEmailValid && isPasswordValid) {
    const confirmed = confirm('Are you sure you want to submit?');
    if (confirmed) {
      alert('Successful signup!');
    } else {
      form.reset();
      emailMsg.textContent = '';
      passwordMsg.textContent = '';
    }
  }
});
