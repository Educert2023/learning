document.addEventListener('DOMContentLoaded', function() {
    // Load user data
    const userProfile = JSON.parse(localStorage.getItem('userProfile')) || {};
    const userName = userProfile.name || 'Marion';
    
    // Update welcome message
    const welcomeHeading = document.getElementById('welcome-message');
    if (welcomeHeading) {
        welcomeHeading.textContent = `Hi ${userName}, welcome to Week 1 IGCSE Training`;
    }
    
    // Setup payment redirects
    const paymentButtons = document.querySelectorAll('.payment-redirect');
    paymentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const course = this.getAttribute('data-course');
            const price = this.getAttribute('data-price');
            localStorage.setItem('selectedCourse', course);
            localStorage.setItem('selectedPrice', price);
            window.location.href = 'payment.html';
        });
    });
    
    // Locked course buttons
    const lockedButtons = document.querySelectorAll('.locked-btn');
    lockedButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('This course is locked. Please enroll to access the materials.');
        });
    });
});