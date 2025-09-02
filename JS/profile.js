document.addEventListener('DOMContentLoaded', function() {
    // Load profile data if exists
    const userProfile = JSON.parse(localStorage.getItem('userProfile')) || {};
    
    // Populate form fields
    document.getElementById('name').value = userProfile.name || 'Marion';
    document.getElementById('email').value = userProfile.email || '';
    document.getElementById('phone').value = userProfile.phone || '';
    document.getElementById('dob').value = userProfile.dob || '';
    document.getElementById('university').value = userProfile.university || '';
    
    // Handle form submission
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const profileData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                dob: document.getElementById('dob').value,
                university: document.getElementById('university').value
            };
            
            // Save to localStorage
            localStorage.setItem('userProfile', JSON.stringify(profileData));
            
            // Show success message
            alert('Profile updated successfully!');
        });
    }
});