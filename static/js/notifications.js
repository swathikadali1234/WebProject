document.addEventListener('DOMContentLoaded', () => {
    const notificationList = document.querySelector('.notification-list');
    const badge = document.querySelector('.sidebar .menu .badge');
    const headerBadge = document.querySelector('.notification-header .badge');

    // Sample notification data (you can replace this with real data from an API or database)
    const notifications = [
        {
            icon: 'A',
            color: 'activity',
            message: 'Activity progress added by Nilesh Pawar',
            link: '#',
            linkText: 'Open',
            timestamp: '11 Apr 2025, 01:40 PM'
        },
        {
            icon: 'A',
            color: 'activity',
            message: 'Activity progress added by Nilesh Pawar',
            link: '#',
            linkText: 'Open',
            timestamp: '9 Apr 2025, 07:23 PM'
        },
        {
            icon: 'A',
            color: 'activity purple',
            message: 'Activity progress added by Akash Mahajan',
            link: '#',
            linkText: 'Open',
            timestamp: '29 Mar 2025, 07:48 PM'
        },
        {
            icon: 'A',
            color: 'activity blue',
            message: 'Activity progress added by Akash Mahajan',
            link: '#',
            linkText: 'Open',
            timestamp: '29 Mar 2025, 04:48 PM'
        },
        {
            icon: 'A',
            color: 'activity brown',
            message: 'Activity progress added by Nilesh Pawar',
            link: '#',
            linkText: 'Open',
            timestamp: '26 Mar 2025, 04:32 PM'
        },
        {
            icon: 'A',
            color: 'activity gray',
            message: 'Activity progress added by Harshvardhan Patil',
            link: '#',
            linkText: 'Open',
            timestamp: '25 Mar 2025, 10:07 AM'
        }
    ];

    // Function to render notifications
    function renderNotifications() {
        notificationList.innerHTML = ''; // Clear existing notifications
        notifications.forEach(notification => {
            const notificationItem = document.createElement('div');
            notificationItem.classList.add('notification-item');

            notificationItem.innerHTML = `
                <span class="icon ${notification.color}">${notification.icon}</span>
                <div class="notification-content">
                    <p>${notification.message} (<a href="${notification.link}">${notification.linkText}</a>)</p>
                    <span class="timestamp">${notification.timestamp}</span>
                </div>
            `;

            notificationList.appendChild(notificationItem);
        });

        // Update badge counts
        badge.textContent = notifications.length;
        headerBadge.textContent = `You have ${notifications.length} New Notifications`;
    }

    // Initial render
    renderNotifications();

    // Clear all notifications
    document.getElementById('clear-notifications').addEventListener('click', () => {
        notifications.length = 0; // Clear the array
        renderNotifications(); // Re-render the list
    });
});