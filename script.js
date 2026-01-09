// Prime Estates - Simple JavaScript

// Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && phone && message) {
                alert('Thank you for your message! We will contact you soon.');
                form.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
});
