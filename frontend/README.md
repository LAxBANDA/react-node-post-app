# My Posts App - Frontend

This is the frontend part of the My Posts application, built with React and Redux. The application allows users to manage posts, which include a name and a description.

## Features

- Insert posts
- Delete posts
- List posts
- Filter posts by name

## Project Structure

```
frontend
├── src
│   ├── components
│   │   ├── Filter.js       # Component for filtering posts
│   │   ├── Form.js         # Component for adding new posts
│   │   └── PostList.js     # Component for displaying the list of posts
│   ├── redux
│   │   ├── actions.js      # Redux action creators for posts
│   │   ├── reducer.js      # Redux reducer for managing posts state
│   │   └── store.js        # Redux store configuration
│   ├── App.js              # Main application component
│   └── index.js            # Entry point of the React application
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the frontend directory:
   ```
   cd my-posts-app/frontend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

## Usage

- Use the form to add new posts.
- Filter the posts by name using the filter component.
- View the list of posts displayed below the form.

## Best Practices

- Follow JSON camel-case for API responses.
- Use JS camel-case for variable and function names.
- Use Ruby snake_case for database column names. 

## API Integration

The frontend communicates with the backend API to manage posts. Ensure that the backend server is running to interact with the posts.

## License

This project is licensed under the MIT License.