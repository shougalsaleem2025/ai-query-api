AI Query System

Project Description
This project is an AI-powered system that converts natural language questions into SQL queries, executes them on a database, and returns the results. The goal is to demonstrate safe AI integration in backend systems.

How It Works
User Question → AI → SQL → Clean → Validate → Execute → Result

The user sends a question in natural language
The AI generates a SQL query
The SQL is cleaned and validated
The query is executed on the database
Results are returned

API Endpoints

POST /api/query
POST /api/query/explain
GET /api/query/history
DELETE /api/query/history
GET /health

Setup

Backend
npm install
npm run start:dev

Frontend
npm install
npm start

Architecture

Controller handles requests
Service contains business logic
AI service generates SQL
Database service executes queries
Schema service provides structure

Security

Only SELECT queries are allowed
Blocks DELETE, UPDATE, DROP, INSERT
SQL is cleaned before execution
Prevents invalid AI queries

AI Integration

Uses Ollama with Qwen model
Schema is passed to AI
Output is cleaned before execution

Features

Natural language to SQL
Query execution
Explanation
Query fingerprint
Validation

Bonus

Query history
Audit logging
Swagger documentation

Swagger

http://localhost:3000/api

Notes

The system does not blindly trust AI output and includes validation and cleaning layers
