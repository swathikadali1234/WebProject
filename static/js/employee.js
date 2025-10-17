function navigateToDetails(employeeCode) {
    // Simulate navigation by storing the employee code and redirecting
    localStorage.setItem('selectedEmployeeCode', employeeCode);
    // For this example, we'll create a simple details page in the same file
    document.body.innerHTML = `
        <h1>Employee Details</h1>
        <p>Employee Code: ${employeeCode}</p>
        <p>Details for this employee can be fetched and displayed here.</p>
        <button onclick="window.location.reload()">Back to Employee List</button>
    `;
}

function filterTable() {
    const input = document.querySelector('.search-bar').value.toLowerCase();
    const rows = document.querySelectorAll('#employeeTable tbody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(input) ? '' : 'none';
    });
}