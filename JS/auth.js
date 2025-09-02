// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const passwordChanged = localStorage.getItem('passwordChanged');
    
    // If not on login page, redirect to login if not authenticated
    if (!window.location.pathname.endsWith('index.html') && 
        (!isLoggedIn || isLoggedIn !== 'true' || !passwordChanged || passwordChanged !== 'true')) {
        window.location.href = 'index.html';
        return;
    }
    
    // If on login page and already logged in, redirect to dashboard
    if (window.location.pathname.endsWith('index.html') && 
        isLoggedIn === 'true' && passwordChanged === 'true') {
        window.location.href = 'dashboard.html';
    }
    
    // Setup logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            window.location.href = 'index.html';
        });
    }
});

// Function to show error messages
function showError(message, elementId = 'error-message') {
    const errorDiv = document.getElementById(elementId);
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 3000);
    }
}