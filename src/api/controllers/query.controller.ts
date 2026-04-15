import { Controller, Post, Body, Get, Delete } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation } from '@nestjs/swagger';
import * as crypto from 'crypto';

import { QueryDto } from '../../application/dto/query.dto';
import { QueryService } from '../../application/services/query.service';

@ApiTags('Query') // Group endpoints under "Query" in Swagger
@Controller('api/query') // Base route for all query-related endpoints
export class QueryController {

  // Inject QueryService to handle business logic
  constructor(private readonly service: QueryService) {}

   
  // Execute Query Endpoint
  
  @Post()
  @ApiOperation({ summary: 'Execute query' }) // Swagger description
  @ApiBody({ type: QueryDto }) // Define request body structure
  async runQuery(@Body() body: QueryDto) {

    // Call service to process the question and execute SQL
    const { sql, result, explanation, duration } =
      await this.service.execute(body.question);

    // Generate a unique fingerprint (hash) for the SQL query
    const fingerprint = crypto
      .createHash('sha256')
      .update(sql)
      .digest('hex');

    // Return response to client
    return {
      sql, // Generated SQL query
      result, // Query result from database
      explanation, // Human-readable explanation
      query_fingerprint: fingerprint, // Unique identifier for the query
      meta: { duration }, // Execution time metadata
    };
  }

 
  //  Get Query History
  
  @Get('history')
  getHistory() {
    // Return stored query history
    return this.service.getHistory();
  }

   
  //  Clear Query History
 
  @Delete('history')
  clearHistory() {
    // Clear all stored queries
    return this.service.clearHistory();
  }

   
  //  Explain Query (No Execution)
   
  @Post('explain')
  async explain(@Body() body: QueryDto) {
    // Generate SQL and explanation without executing it
    return this.service.explain(body.question);
  }
}