import os
from flask import Flask, render_template, request, redirect, url_for
import mysql.connector

app = Flask(__name__)

# Database Connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="task_manager"
)
cursor = db.cursor()

# Home route
@app.route('/')
def home():
    return render_template('home.html')

# Show all users
@app.route('/users')
def users():
    cursor.execute("SELECT u.id, u.username, u.email, u.role, t.name FROM users u LEFT JOIN teams t ON u.team_id = t.id")
    data = cursor.fetchall()
    return render_template('users.html', users=data)

# Show all teams
@app.route('/teams')
def teams():
    cursor.execute("SELECT * FROM teams")
    data = cursor.fetchall()
    return render_template('teams.html', teams=data)

# Add ticket form
@app.route('/add_ticket', methods=['GET', 'POST'])
def add_ticket():
    if request.method == 'POST':
        title = request.form['title']
        description = request.form['description']
        priority = request.form['priority']
        team_id = request.form['assigned_to_team']
        created_by = request.form['created_by']  # You can also take it from session

        sql = """
            INSERT INTO tickets (title, description, priority, assigned_to_team, created_by)
            VALUES (%s, %s, %s, %s, %s)
        """
        values = (title, description, priority, team_id, created_by)
        cursor.execute(sql, values)
        db.commit()
        return redirect(url_for('tickets'))
    
    cursor.execute("SELECT id, name FROM teams")
    teams = cursor.fetchall()
    cursor.execute("SELECT id, username FROM users")
    users = cursor.fetchall()
    return render_template('add_ticket.html', teams=teams, users=users)
# Show all tickets
@app.route('/tickets')
def tickets():
    cursor.execute("""
        SELECT t.id, t.title, t.status, t.priority, tm.name AS team_name, u.username, t.created_at
        FROM tickets t
        LEFT JOIN teams tm ON t.assigned_to_team = tm.id
        LEFT JOIN users u ON t.created_by = u.id
        ORDER BY t.created_at DESC
    """)
    data = cursor.fetchall()
    return render_template('tickets.html', tickets=data)

# Success route
@app.route('/success')
def success():
    return render_template('success.html')

if __name__ == '__main__':
    app.run(debug=True)
