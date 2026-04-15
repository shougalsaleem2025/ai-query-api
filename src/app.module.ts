import { Module } from '@nestjs/common';

import { QueryController } from './api/controllers/query.controller';
import { HealthController } from './api/controllers/health.controller';

import { QueryService } from './application/services/query.service';
import { AiService } from './infrastructure/ai/ai.service';
import { DatabaseService } from './infrastructure/database/database.service';
import { SchemaService } from './infrastructure/schema/schema.service';

@Module({
  // Register all application controllers (API endpoints)
  controllers: [
    QueryController,   // Handles query-related endpoints
    HealthController,  // Health check endpoint
  ],

  // Register all providers (services) for dependency injection
  providers: [
    QueryService,      // Core business logic for processing queries
    AiService,         // Handles AI interaction (text → SQL)
    DatabaseService,   // Executes SQL queries on MySQL
    SchemaService,     // Provides database schema for AI context
  ],
})
export class AppModule {}