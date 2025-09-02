document.addEventListener('DOMContentLoaded', function() {
    // Get selected course and price
    const course = localStorage.getItem('selectedCourse') || 'IGCSE Materials';
    const price = localStorage.getItem('selectedPrice') || '999';
    
    // Update payment page
    document.getElementById('course-name').textContent = course;
    document.getElementById('course-price').textContent = `Ksh ${price}`;
    
    // Handle payment form submission
    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get phone number
            const phone = document.getElementById('phone').value;
            
            // Validate phone number (simple check)
            if (!phone.startsWith('254') || phone.length !== 12) {
                showError('Please enter a valid Kenyan phone number (254...)');
                return;
            }
            
            // Show payment instructions
            alert(`Payment instructions sent to ${phone}. 
                   Please use Paybill: 222111, Account: 2468890 to complete your payment of Ksh ${price}.`);
            
            // In a real application, you would process payment here
            
            // Redirect back to dashboard after a delay
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 3000);
        });
    }
});