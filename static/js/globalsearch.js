const globalSearch = document.getElementById('global-search');
const searchPanel = document.getElementById('searchPanel');
const closeSearch = document.getElementById('closeSearch');
const notifications = document.getElementById('notifications');
const notificationPanel = document.getElementById('notificationPanel');

globalSearch.addEventListener('click', (e) => {
    e.preventDefault();
    searchPanel.style.display = searchPanel.style.display === 'block' ? 'none' : 'block';
    notificationPanel.style.display = 'none'; // Close notifications if open
});

closeSearch.addEventListener('click', () => {
    searchPanel.style.display = 'none';
});

notifications.addEventListener('click', (e) => {
    e.preventDefault();
    notificationPanel.style.display = notificationPanel.style.display === 'block' ? 'none' : 'block';
    searchPanel.style.display = 'none'; // Close search panel if open
});