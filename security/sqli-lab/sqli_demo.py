
import sqlite3

# Create a separate database for our SQL Injection lab
conn = sqlite3.connect("sqli_lab.db")

cursor = conn.cursor()

# Create a dummy users table
cursor.execute("""
CREATE TABLE IF NOT EXISTS lab_users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL,
    password TEXT NOT NULL
)
""")

# Insert dummy users
cursor.executemany("""
INSERT INTO lab_users (username, password)
VALUES (?, ?)
""", [
    ("alice", "alice123"),
    ("bob", "bob123"),
    ("admin", "admin123")
])

conn.commit()

print("SQL Injection lab database created!")
print("Dummy users inserted successfully.")

conn.close()

# Intentionally vulnerable login function
def vulnerable_login(username, password):

    conn = sqlite3.connect("sqli_lab.db")
    cursor = conn.cursor()

    # WARNING: User input is directly joined into SQL
    query = (
        "SELECT * FROM lab_users "
        "WHERE username = '" + username +
        "' AND password = '" + password + "'"
    )

    print("\nSQL query being executed:")
    print(query)

    cursor.execute(query)
    result = cursor.fetchone()

    conn.close()

    if result:
        print("\nLogin successful!")
        print("Welcome:", result[1])
    else:
        print("\nInvalid username or password.")


# Get login details from the user
username = input("Enter username: ")
password = input("Enter password: ")

vulnerable_login(username, password)

