# Primetrade Backend Developer Assignment

## Tech Stack

* React.js
* Node.js
* Express.js
* MongoDB Atlas
* JWT Authentication
* bcryptjs
* Swagger

## Features

### Authentication

* User Registration
* User Login
* Password Hashing
* JWT Authentication

### Authorization

* USER Role
* ADMIN Role

### Task Management

* Create Task
* Get Tasks
* Update Task
* Delete Task

### Frontend

* Register Page
* Login Page
* Dashboard
* Task CRUD Operations

## API Endpoints

### Authentication

POST /api/v1/auth/register

POST /api/v1/auth/login

### Tasks

GET /api/v1/tasks

GET /api/v1/tasks/:id

POST /api/v1/tasks

PUT /api/v1/tasks/:id

DELETE /api/v1/tasks/:id

## Setup

Backend

npm install

npm run dev

Frontend

npm install

npm start

## Scalability Notes

This project follows a modular MVC architecture, making it easy to scale and maintain.

Future improvements:

* Redis caching
* Load balancing
* Docker containerization
* Microservices architecture
* Centralized logging and monitoring

## API Documentation

Swagger UI:

http://localhost:5000/api-docs
