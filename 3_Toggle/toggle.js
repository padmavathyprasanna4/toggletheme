// Check if the user has a saved theme in localStorage
const savedTheme = localStorage.getItem('theme');

// Set the initial theme based on localStorage
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('mode-icon').src = 'images/moon-icon.png'; // Dark mode icon
} else {
    document.body.classList.remove('dark-mode');
    document.getElementById('mode-icon').src = 'images/sun-icon.png'; // Light mode icon
}

// Function to toggle between dark and light mode
document.getElementById('toggle-btn').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');

    // Save the current mode to localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        document.getElementById('mode-icon').src = 'images/moon-icon.png'; // Dark mode icon
    } else {
        localStorage.setItem('theme', 'light');
        document.getElementById('mode-icon').src = 'images/sun-icon.png'; // Light mode icon
    }
});
