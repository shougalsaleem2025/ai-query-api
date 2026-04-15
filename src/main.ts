import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {

  // Create the NestJS application instance
  const app = await NestFactory.create(AppModule);

  // Enable Cross-Origin Resource Sharing (CORS)
  // Allows frontend (React) to communicate with backend
  app.enableCors();

  // Configure Swagger (API documentation)
  const config = new DocumentBuilder()
    .setTitle('AI Query API') // API title shown in Swagger UI
    .setDescription('Text to SQL API using AI') // API description
    .setVersion('1.0') // API version
    .addTag('Query') // Group endpoints under "Query"
    .build();

  // Generate Swagger document
  const document = SwaggerModule.createDocument(app, config);

  // Setup Swagger UI at /api
  SwaggerModule.setup('api', app, document);

  // Start server on port 3000
  await app.listen(3000);

  // Log application URLs
  console.log('http://localhost:3000');
  console.log('Swagger http://localhost:3000/api');
}

// Bootstrap the application
bootstrap();