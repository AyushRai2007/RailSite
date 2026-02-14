require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');

async function setupDatabase() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      multipleStatements: true
    });

    console.log('Connected to MySQL server');

    // Read and execute schema.sql
    if (fs.existsSync('schema.sql')) {
      const schema = fs.readFileSync('schema.sql', 'utf8');
      console.log('Executing schema.sql...');
      
      // Split by semicolon and execute each statement separately
      const statements = schema.split(';').filter(stmt => stmt.trim().length > 0);
      
      for (const statement of statements) {
        if (statement.trim()) {
          await connection.execute(statement);
          console.log('✓ Executed:', statement.split('\n')[0].substring(0, 50) + '...');
        }
      }
      console.log('✅ All tables created successfully');
    } else {
      console.log('❌ schema.sql file not found');
      return;
    }

    // Read and execute seed.sql
    if (fs.existsSync('seed.sql')) {
      const seed = fs.readFileSync('seed.sql', 'utf8');
      console.log('Executing seed.sql...');
      
      const seedStatements = seed.split(';').filter(stmt => stmt.trim().length > 0);
      
      for (const statement of seedStatements) {
        if (statement.trim()) {
          await connection.execute(statement);
        }
      }
      console.log('✅ Sample data inserted');
    } else {
      console.log('⚠️ seed.sql file not found (continuing without sample data)');
    }

    console.log('🎉 Database setup completed!');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.error('Full error:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();