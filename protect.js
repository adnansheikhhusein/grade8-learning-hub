// ====================
// PAGE PROTECTION
// ====================
document.addEventListener('DOMContentLoaded', () => {
    const storedName = localStorage.getItem('loggedUserName');

    if (!storedName) {
        // Go back one folder level, then to login.html
        window.location.href = '../../login.html';
    }
});
