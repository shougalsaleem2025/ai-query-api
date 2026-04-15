import { Injectable } from '@nestjs/common';

@Injectable()
export class SchemaService {

  // Returns a textual representation of the database schema
  // This schema is used by the AI model to understand table structure and relationships
  async getSchema(): Promise<string> {
    return `
Users(id, name, city, email, createdAt)
Orders(id, userId, amount, status, createdAt)
Relationship: Orders.userId = Users.id
`;
  }
}