# Backend API for My Posts App

This is the backend part of the My Posts App, which is built using Node.js and Express. The backend provides a RESTful API for managing posts, which include a name and a description.

## Table of Contents

- [Installation](#installation)
- [API Endpoints](#api-endpoints)
- [Database](#database)
- [Usage](#usage)

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/my-posts-app.git
   ```

2. Navigate to the backend directory:
   ```
   cd my-posts-app/backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up your PostgreSQL database and update the connection details in `src/db/index.js`.

5. Start the server:
   ```
   npm start
   ```

## API Endpoints

- **POST /api/posts**
  - Create a new post.
  - Request body should contain:
    ```json
    {
      "name": "Post Name",
      "description": "Post Description"
    }
    ```
  - Returns the created post.

- **DELETE /api/posts/:id**
  - Delete a post by ID.
  - Returns the deleted post.

- **GET /api/posts**
  - Retrieve a list of all posts.
  - Returns an array of posts.

## Database

This application uses PostgreSQL as the database. Ensure that you have PostgreSQL installed and running. The database connection is established in `src/db/index.js`.

## Usage

Once the server is running, you can interact with the API using tools like Postman or cURL to test the endpoints. The frontend application will also connect to this backend to manage posts.