# User Management System

A React application built with Redux for state management that performs CRUD operations on users from the JSONPlaceholder API.

## Features

- **Read**: Display all users in a responsive card layout
- **Create**: Add new users through a modal form
- **Update**: Edit existing user details with a modal
- **Delete**: Remove users with confirmation dialog
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean interface using Bootstrap 5

## Technologies Used

- React 18
- Redux Toolkit
- React Redux
- Bootstrap 5
- Bootstrap Icons
- Axios
- JSONPlaceholder API

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── UserCard.js      # Individual user card component
│   ├── UserList.js      # Main user list component
│   └── UserModal.js     # Modal for create/edit operations
├── store/
│   ├── store.js         # Redux store configuration
│   └── userSlice.js     # User slice with CRUD operations
├── App.js               # Main app component
├── App.css              # Custom styles
└── index.js             # App entry point
```

## API Integration

The application connects to the JSONPlaceholder API (`https://jsonplaceholder.typicode.com/users`) for user data. Note that this is a testing API, so:

- Create operations will return a mock response with ID 11
- Update operations will return the updated data
- Delete operations will return a success response
- All operations are simulated and don't persist data

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Features in Detail

### User List
- Displays users in a responsive grid layout
- Shows user information including name, email, phone, website, and address
- Loading spinner while fetching data
- Error handling with dismissible alerts

### Add User Modal
- Form with validation for required fields
- Includes personal information, contact details, and address
- Responsive design that works on all screen sizes

### Edit User Modal
- Pre-populated form with existing user data
- Same validation and styling as add modal
- Updates user information in the Redux store

### Delete Functionality
- Confirmation dialog before deletion
- Removes user from the list immediately
- Error handling for failed operations

## Responsive Design

The application is fully responsive and includes:
- Mobile-first design approach
- Responsive grid system using Bootstrap
- Touch-friendly buttons and forms
- Optimized layouts for different screen sizes

## State Management

The application uses Redux Toolkit for state management with:
- Async thunks for API calls
- Proper loading and error states
- Optimistic updates for better UX
- Centralized state management