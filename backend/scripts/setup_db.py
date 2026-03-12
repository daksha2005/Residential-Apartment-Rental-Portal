import psycopg2
import os

# Database connection parameters
db_params = {
    'host': 'localhost',
    'port': '5432',
    'user': 'postgres',
    'password': 'Dakshu@2005',
    'database': 'postgres'  # Connect to default database first
}

try:
    # Connect to PostgreSQL
    conn = psycopg2.connect(**db_params)
    conn.autocommit = True
    cursor = conn.cursor()
    
    # Create database if it doesn't exist
    cursor.execute("SELECT 1 FROM pg_database WHERE datname = 'rental_portal'")
    if not cursor.fetchone():
        cursor.execute("CREATE DATABASE rental_portal")
        print("Database 'rental_portal' created successfully")
    else:
        print("Database 'rental_portal' already exists")
    
    # Create user if it doesn't exist
    cursor.execute("SELECT 1 FROM pg_roles WHERE rolname = 'rental_user'")
    if not cursor.fetchone():
        cursor.execute("""
            CREATE USER rental_user WITH PASSWORD 'Dakshu@2005'
        """)
        cursor.execute("""
            GRANT ALL PRIVILEGES ON DATABASE rental_portal TO rental_user
        """)
        # Grant schema permissions
        cursor.execute("""
            GRANT ALL ON SCHEMA public TO rental_user
        """)
        cursor.execute("""
            GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO rental_user
        """)
        cursor.execute("""
            GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO rental_user
        """)
        print("User 'rental_user' created successfully")
    else:
        print("User 'rental_user' already exists")
        # Update password and permissions
        cursor.execute("ALTER USER rental_user WITH PASSWORD 'Dakshu@2005'")
        cursor.execute("GRANT ALL PRIVILEGES ON DATABASE rental_portal TO rental_user")
        # Grant schema permissions
        cursor.execute("GRANT ALL ON SCHEMA public TO rental_user")
        cursor.execute("GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO rental_user")
        cursor.execute("GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO rental_user")
        print("User 'rental_user' updated")
    
    cursor.close()
    conn.close()
    
    # Now test connection with rental_user
    rental_params = {
        'host': 'localhost',
        'port': '5432',
        'user': 'rental_user',
        'password': 'Dakshu@2005',
        'database': 'rental_portal'
    }
    
    conn = psycopg2.connect(**rental_params)
    cursor = conn.cursor()
    
    # Read and execute init.sql from parent directory
    init_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'init.sql')
    with open(init_path, 'r') as f:
        init_sql = f.read()
    
    cursor.execute(init_sql)
    print("Database schema initialized successfully")
    
    # Insert demo users
    from werkzeug.security import generate_password_hash
    
    # Admin user
    admin_password = generate_password_hash('Admin@123')
    cursor.execute("""
        INSERT INTO users (email, password_hash, first_name, last_name, role, is_active)
        VALUES (%s, %s, %s, %s, %s, %s)
        ON CONFLICT (email) DO NOTHING
    """, ('admin@rentalportal.com', admin_password, 'Admin', 'User', 'admin', True))
    
    # Resident users
    resident_password = generate_password_hash('User@123')
    cursor.execute("""
        INSERT INTO users (email, password_hash, first_name, last_name, phone, role, is_active)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
        ON CONFLICT (email) DO NOTHING
    """, ('john.doe@email.com', resident_password, 'John', 'Doe', '+1234567890', 'resident', True))
    
    cursor.execute("""
        INSERT INTO users (email, password_hash, first_name, last_name, phone, role, is_active)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
        ON CONFLICT (email) DO NOTHING
    """, ('jane.smith@email.com', resident_password, 'Jane', 'Smith', '+0987654321', 'resident', True))
    
    conn.commit()
    print("Demo users created successfully")
    
    cursor.close()
    conn.close()
    
    print("\nDatabase setup completed successfully!")
    print("Demo credentials:")
    print("Admin: admin@rentalportal.com / Admin@123")
    print("Resident 1: john.doe@email.com / User@123")
    print("Resident 2: jane.smith@email.com / User@123")
    
except Exception as e:
    print(f"Error: {e}")
    print("Make sure PostgreSQL is running and you can connect with the postgres user.")
