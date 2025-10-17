document.addEventListener('DOMContentLoaded', () => {
    // Add hover effect for sidebar menu items (already handled via CSS, but keeping this for consistency)
    document.querySelectorAll('.menu a').forEach(item => {
        item.addEventListener('mouseover', () => {
            if (!item.classList.contains('active')) {
                item.style.backgroundColor = '#3b82f6';
            }
        });
        item.addEventListener('mouseout', () => {
            if (!item.classList.contains('active')) {
                item.style.backgroundColor = 'transparent';
            }
        });
    });

    // Logout functionality
    document.querySelector('.logout').addEventListener('click', () => {
        alert('Logging out...');
        // Optionally redirect to logout page (e.g., index.html)
        window.location.href = 'index.html';
    });

    // Card click functionality (remove alert since navigation is handled by <a> tags)
    document.querySelectorAll('.card').forEach(card => {
        // No need for a click event listener since the <a> tag handles navigation
        // If you want to add additional behavior before navigation, you can do so here
        card.addEventListener('click', (event) => {
            // Optional: Add any pre-navigation logic here (e.g., logging, analytics)
            console.log(`Navigating to ${card.querySelector('span').textContent} section...`);
            // Navigation will happen automatically via the <a> tag's href
        });
    });
});