import { ApiProperty } from '@nestjs/swagger';

// Data Transfer Object (DTO) for incoming query requests
export class QueryDto {

  // The user's natural language question
  // Example is shown in Swagger UI for better API documentation
  @ApiProperty({ example: 'total revenue from Riyadh users' })
  question: string;
}