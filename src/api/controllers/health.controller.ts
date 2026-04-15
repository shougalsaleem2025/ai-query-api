import { Controller, Get, Logger } from '@nestjs/common';
import { DatabaseService } from '../../infrastructure/database/database.service';
import axios from 'axios';

@Controller('health')
export class HealthController {
  private logger = new Logger('HealthController');

  constructor(private readonly db: DatabaseService) {}

  @Get()
  async check() {
    let dbStatus = 'down';
    let aiStatus = 'down';

    //  DB Check
    try {
      await this.db.executeQuery('SELECT 1');
      dbStatus = 'connected';
    } catch (e) {
      this.logger.error('DB Health Failed');
    }

    //  AI Check (Ollama)
    try {
      const res = await axios.get('http://localhost:11434/api/tags');
      if (res.data) {
        aiStatus = 'running';
      }
    } catch (e) {
      this.logger.error('AI Health Failed');
    }

    const status =
      dbStatus === 'connected' && aiStatus === 'running'
        ? 'ok'
        : 'error';

    return {
      status,
      services: {
        database: dbStatus,
        ai: aiStatus,
      },
      timestamp: new Date(),
    };
  }
}