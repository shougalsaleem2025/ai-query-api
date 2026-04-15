// Validates the generated SQL query for security purposes
export function validateQuery(sql: string) {

    // List of forbidden SQL operations to prevent data modification or damage
    const forbidden = ['INSERT', 'UPDATE', 'DELETE', 'DROP'];
  
    // Check if the query contains any forbidden keywords
    for (const word of forbidden) {
      if (sql.toUpperCase().includes(word)) {
        // Throw an error if an unsafe operation is detected
        throw new Error('Unsafe query detected');
      }
    }
  
    // Ensure that only SELECT queries are allowed
    if (!sql.toUpperCase().startsWith('SELECT')) {
      throw new Error('Only SELECT allowed');
    }
  }