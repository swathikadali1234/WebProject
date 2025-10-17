// Handle tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Handle sidebar menu highlighting
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.menu a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Remove chip badge
const chipCloseBtn = document.querySelector('.chip .close');
if (chipCloseBtn) {
  chipCloseBtn.addEventListener('click', () => {
    chipCloseBtn.parentElement.remove();
  });
}

// Handle Assign button click
document.querySelector('.assign-btn')?.addEventListener('click', () => {
  alert('Assign button clicked. Implement logic here.');
});

// Refresh Recent Activities
document.querySelector('.refresh')?.addEventListener('click', () => {
  alert('Refreshing activities... Implement logic here.');
});

// Handle Add Ticket button click (slide-in panel)
document.querySelector('.Add-btn')?.addEventListener('click', () => {
  const container = document.getElementById('add-ticket-form');
  container.style.display = 'block';

  fetch('../templates/add_ticket.html')
    .then(response => response.text())
    .then(html => {
      container.innerHTML = `
        <div class="add-ticket-panel">
          <div style="text-align:right;">
            <button onclick="closeAddTicketPanel()" style="font-size: 20px; border: none; background: none;">&times;</button>
          </div>
          ${html}
        </div>
      `;
    });
});

// Function to close Add Ticket Panel
function closeAddTicketPanel() {
  document.getElementById('add-ticket-form').style.display = 'none';
}
