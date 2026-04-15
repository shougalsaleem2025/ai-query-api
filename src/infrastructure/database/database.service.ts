import { Injectable } from '@nestjs/common';
import mysql from 'mysql2/promise';

@Injectable()
export class DatabaseService {

  // Create a MySQL connection pool for efficient database access
  private pool = mysql.createPool({
    host: 'localhost',        // Database host
    user: 'root',             // Database username
    password: '',             // Database password
    database: 'ai_query_db',  // Target database
  });

  // Executes a SQL query and returns the result
  async executeQuery(sql: string) {

    // Run the query using the connection pool
    const [rows] = await this.pool.query(sql);

    // Return the result rows
    return rows;
  }
}