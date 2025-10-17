
// Load saved username if available
window.onload = function() {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
        document.getElementById('username').value = savedUsername;
        document.getElementById('rememberMe').checked = true;
    }
};

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    const error = document.getElementById('error');

    if (username === 'Swathi' && password === 'Swathi') {
        if (rememberMe) {
            localStorage.setItem('username', username);
        } else {
            localStorage.removeItem('username');
        }
        window.location.href = 'dashboard.html';
    } else {
        error.textContent = 'Invalid username or password';
    }
}