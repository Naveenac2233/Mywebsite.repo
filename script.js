// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get the header h1 element
    const title = document.querySelector('header h1');
    
    // Add click event
    title.addEventListener('click', function() {
        alert('Welcome to my website! 👋');
    });
    
    // Change title style on mouse hover
    title.style.cursor = 'pointer';
    
    // Log message to console
    console.log('Website loaded successfully!');
    
});
