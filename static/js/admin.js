// Simulated data (replacing database)
const teams = [
    { id: 1, name: "BRM" },
    { id: 2, name: "ASAP" },
    { id: 3, name: "OAP" },
    { id: 4, name: "MONITORING" },
];

const users = JSON.parse(localStorage.getItem('users')) || [];
const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
const ticketMessages = JSON.parse(localStorage.getItem('ticketMessages')) || [];

// Populate teams in dropdowns
function populateTeams() {
    const userTeamSelect = document.querySelector('select[name="team_id"]');
    const ticketTeamSelect = document.querySelector('select[name="assigned_to_team"]');
    
    teams.forEach(team => {
        const option1 = document.createElement('option');
        option1.value = team.id;
        option1.textContent = team.name;
        userTeamSelect.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = team.id;
        option2.textContent = team.name;
        ticketTeamSelect.appendChild(option2);
    });
}

// Populate team members overview
function populateTeamMembers() {
    const tbody = document.getElementById('team-members-tbody');
    const totalMembersSpan = document.getElementById('total-members');
    
    const teamCounts = teams.map(team => {
        const memberCount = users.filter(user => user.team_id == team.id).length;
        return { name: team.name, member_count: memberCount };
    });

    const totalMembers = users.filter(user => user.team_id).length;
    totalMembersSpan.textContent = totalMembers;

    tbody.innerHTML = '';
    teamCounts.forEach(team => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${team.name}</td>
            <td>${team.member_count}</td>
        `;
        tbody.appendChild(row);
    });
}

// Notification system
let notifications = [];

function addNotification(message, type = 'success') {
    const notificationList = document.getElementById('notification-list');
    const notificationBox = document.getElementById('notification-box');
    const notificationCount = document.getElementById('notification-count');

    const notificationItem = document.createElement('div');
    notificationItem.className = 'notification-item';

    const icon = document.createElement('div');
    icon.className = `notification-icon ${type}`;
    icon.textContent = type === 'success' ? '✓' : '✗';
    notificationItem.appendChild(icon);

    const messageSpan = document.createElement('span');
    messageSpan.textContent = message;
    notificationItem.appendChild(messageSpan);

    notifications.push(notificationItem);
    notificationList.appendChild(notificationItem);

    notificationCount.textContent = `You have ${notifications.length} New${notifications.length !== 1 ? 's' : ''}`;
    notificationBox.classList.add('show');
}

function clearNotifications() {
    const notificationList = document.getElementById('notification-list');
    const notificationBox = document.getElementById('notification-box');
    const notificationCount = document.getElementById('notification-count');

    notificationList.innerHTML = '';
    notifications = [];
    notificationCount.textContent = '';
    notificationBox.classList.remove('show');
}

// Handle user creation
document.getElementById('create-user-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const username = formData.get('username').trim();
    const password = formData.get('password').trim();
    const email = formData.get('email').trim();
    const role = formData.get('role');
    const team_id = formData.get('team_id') || null;

    const newUser = {
        id: users.length + 1,
        username,
        password,
        email,
        role,
        team_id
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    addNotification('User created successfully', 'success');
    populateTeamMembers();
    this.reset();
});

// Handle ticket creation
let lastTicketId = null;
document.getElementById('create-ticket-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const title = formData.get('title').trim();
    const description = formData.get('description').trim();
    const priority = formData.get('priority');
    const assigned_to_team = formData.get('assigned_to_team');

    if (!title) {
        addNotification('Ticket title is required', 'error');
        return;
    }

    const newTicket = {
        id: tickets.length + 1,
        title,
        description,
        priority,
        assigned_to_team,
        status: 'open'
    };

    tickets.push(newTicket);
    localStorage.setItem('tickets', JSON.stringify(tickets));
    lastTicketId = newTicket.id;

    addNotification('Ticket created successfully', 'success');
    document.getElementById('button-group').style.display = 'flex';
    this.reset();
});

// Show message form when "Submit" button is clicked
document.getElementById('submit-message-btn').addEventListener('click', function() {
    if (lastTicketId) {
        document.getElementById('message-ticket-id').value = lastTicketId;
        document.getElementById('message-form-container').style.display = 'block';
    }
});

// Handle message submission
document.getElementById('submit-message-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const ticket_id = formData.get('ticket_id');
    const message = formData.get('message').trim();

    if (!message) {
        addNotification('Message cannot be empty', 'error');
        return;
    }

    const newMessage = {
        id: ticketMessages.length + 1,
        ticket_id: parseInt(ticket_id),
        message
    };

    ticketMessages.push(newMessage);
    localStorage.setItem('ticketMessages', JSON.stringify(ticketMessages));
    addNotification('Message submitted successfully', 'success');
    this.reset();
    document.getElementById('message-form-container').style.display = 'none';
});

// Handle logout
document.getElementById('logout-btn').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'index.html';
});

// Initialize the page
populateTeams();
populateTeamMembers();

// Attach clear notifications event listener
document.getElementById('clear-notifications').addEventListener('click', clearNotifications);