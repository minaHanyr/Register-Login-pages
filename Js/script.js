// Access DOM elements
const registerSection = document.getElementById('register-section');
const loginSection = document.getElementById('login-section');
const welcomeSection = document.getElementById('welcome-section');
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const registerMessage = document.getElementById('register-message');
const loginMessage = document.getElementById('login-message');
const welcomeMessage = document.getElementById('welcome-message');
const logoutBtn = document.getElementById('logout-btn');
const toLoginLink = document.getElementById('to-login');
const toRegisterLink = document.getElementById('to-register');

  // Utility: Show which section, hide others 
function showSection(section) {
    registerSection.hidden = section !== registerSection;
    loginSection.hidden = section !== loginSection;
    welcomeSection.hidden = section !== welcomeSection;
    // Clear messages
    registerMessage.textContent = '';
    loginMessage.textContent = '';
}

  // Store users in localStorage as an array
function getUsers() {
    const usersJSON = localStorage.getItem('users');
    return usersJSON ? JSON.parse(usersJSON) : [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

  // Email validation helper
function isValidEmail(email) {
    // Basic validation pattern
    const pattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    return pattern.test(email);
}

// Register user handler
registerForm.addEventListener('submit', e => {
e.preventDefault();

const name = registerForm['name'].value.trim();
const email = registerForm['email'].value.trim().toLowerCase();
const password = registerForm['password'].value;

// Basic validations
if (!name) {
    showMessage(registerMessage, 'Please enter your name.', 'error');
    return;
}
if (!isValidEmail(email)) {
    showMessage(registerMessage, 'Please enter a valid email address.', 'error');
    return;
}
if (password.length < 6) {
    showMessage(registerMessage, 'Password must be at least 6 characters.', 'error');
    return;
}

const users = getUsers();

    // Check for duplicate email
if (users.some(user => user.email === email)) {
    showMessage(registerMessage, 'This email is already registered. Please use a different one.', 'error');
    return;
}

    // Save user
users.push({ name, email, password });
saveUsers(users);

showMessage(registerMessage, 'Registration successful! You can now log in.', 'success');
registerForm.reset();

    // Automatically switch to login after a short delay
setTimeout(() => {
        showSection(loginSection);
    }, 1500);
});

  // Login user handler
loginForm.addEventListener('submit', e => {
e.preventDefault();

const email = loginForm['email'].value.trim().toLowerCase();
    const password = loginForm['password'].value;

    if (!isValidEmail(email)) {
        showMessage(loginMessage, 'Please enter a valid email address.', 'error');
        return;
    }
    if (!password) {
        showMessage(loginMessage, 'Please enter your password.', 'error');
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Save logged-in user to sessionStorage (optional for state management)
        sessionStorage.setItem('loggedInUser', JSON.stringify(user));
        showWelcome(user.name);
    } else {
        showMessage(loginMessage, 'Invalid email or password. Please try again.', 'error');
    }
});

  // Show welcome message after successful login
function showWelcome(name) {
    welcomeMessage.textContent = `Hello, ${name}! Welcome back.`;
    showSection(welcomeSection);
    logoutBtn.focus();
}

  // Logout handler clears sessionStorage and returns to login
logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('loggedInUser');
    showSection(loginSection);
});

  // Toggle links event handlers
toLoginLink.addEventListener('click', () => showSection(loginSection));
toRegisterLink.addEventListener('click', () => showSection(registerSection));

toLoginLink.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showSection(loginSection);
    }
});
toRegisterLink.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showSection(registerSection);
    }
});

  // Helper to show messages with visually distinct styles
function showMessage(element, message, type = 'error') {
    element.textContent = message;
    element.className = '';
    if (type === 'error') {
        element.classList.add('error');
    } else if (type === 'success') {
        element.classList.add('success');
    }
    element.setAttribute('aria-live', 'assertive');
}

  // On page load, show registration section by default
showSection(registerSection);