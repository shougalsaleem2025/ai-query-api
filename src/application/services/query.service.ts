import { Injectable, Logger } from '@nestjs/common';
import { AiService } from '../../infrastructure/ai/ai.service';
import { DatabaseService } from '../../infrastructure/database/database.service';
import { validateQuery } from '../../common/security/hex-analytica.validator';
import * as fs from 'fs';

@Injectable()
export class QueryService {
  private logger = new Logger('QueryService');
  private history: any[] = [];

  constructor(
    private readonly ai: AiService,
    private readonly db: DatabaseService,
  ) {}

 
  //  MAIN EXECUTION
  
  async execute(question: string) {
    if (!question || question.length < 3) {
      throw new Error('Invalid question');
    }

    this.logger.log(`Incoming question: ${question}`);

    // 1️ Generate SQL
    let sql = await this.ai.generateSql(question);
    this.logger.log(`Generated SQL: ${sql}`);

    // 2️ Clean SQL
    sql = this.cleanSql(sql);
    this.logger.log(`Cleaned SQL: ${sql}`);

    // 3️ Security validation
    validateQuery(sql);

    try {
      const start = Date.now();

      // 4️ Execute query
      const result = await this.db.executeQuery(sql);

      const duration = Date.now() - start;

      this.logger.log(`Executed in ${duration}ms`);

      const explanation = this.generateExplanation(sql);

      // Save history (in-memory)
      this.history.push({
        question,
        sql,
        explanation,
        duration,
        timestamp: new Date(),
      });

      if (this.history.length > 50) {
        this.history.shift();
      }

      //  AUDIT LOG  
      fs.appendFileSync(
        'audit.log',
        JSON.stringify({
          question,
          sql,
          duration,
          timestamp: new Date(),
          status: 'success',
        }) + '\n'
      );

      return {
        sql,
        explanation,
        result,
        duration,
      };

    } catch (error: any) {
      this.logger.error('Database error');
      this.logger.error(error.message);

      //  AUDIT LOG 
      fs.appendFileSync(
        'audit.log',
        JSON.stringify({
          question,
          sql,
          timestamp: new Date(),
          status: 'error',
          error: error.message,
        }) + '\n'
      );

      throw new Error('Database query failed');
    }
  }

   
  //  EXPLAIN ONLY
   
  async explain(question: string) {
    let sql = await this.ai.generateSql(question);
    sql = this.cleanSql(sql);

    return {
      sql,
      explanation: this.generateExplanation(sql),
    };
  }

   
  // CLEAN SQL
   
  private cleanSql(sql: string): string {
    let cleaned = sql.trim();

    // Remove markdown
    cleaned = cleaned.replace(/```sql|```/g, '');

    // Extract from SELECT
    const index = cleaned.toUpperCase().indexOf('SELECT');
    if (index !== -1) {
      cleaned = cleaned.substring(index);
    }

    // Fix extra brackets
    while (
      cleaned.endsWith(')') &&
      (cleaned.match(/\(/g)?.length || 0) <
        (cleaned.match(/\)/g)?.length || 0)
    ) {
      cleaned = cleaned.slice(0, -1);
    }

    // Fix alias issue
    const aliasMatch = cleaned.match(/SUM\(amount\)\s*\)\s*AS\s*(\w+)/i);
    if (aliasMatch) {
      const alias = aliasMatch[1];

      cleaned = cleaned.replace(
        /SUM\(amount\)\s*\)\s*AS\s*\w+/i,
        `SUM(amount) AS ${alias}`
      );
    }

    // Normalize table names
    cleaned = cleaned.replace(/\bUsers\b/gi, 'users');
    cleaned = cleaned.replace(/\bOrders\b/gi, 'orders');

    // Remove semicolon
    cleaned = cleaned.replace(/;+$/, '');

    return cleaned.trim();
  }

   
  // EXPLANATION
 
  private generateExplanation(sql: string): string {
    const lower = sql.toLowerCase();

    if (lower.includes('sum')) {
      return 'This query calculates a total using SUM.';
    }

    if (lower.includes('count')) {
      return 'This query counts the number of records.';
    }

    if (lower.includes('join')) {
      return 'This query joins data from multiple tables.';
    }

    return 'This query retrieves data based on your request.';
  }

 
  // HISTORY
 
  getHistory() {
    return this.history;
  }

  clearHistory() {
    this.history = [];
    return { message: 'History cleared' };
  }
}