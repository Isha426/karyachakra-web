# KaryaChakra Web

A basic React-based web version of the KaryaChakra mobile application, designed to provide a simple and responsive workplace task management experience.

## Features

- Responsive dashboard with task statistics
- Task management with search and filters
- Task creation with form validation
- Priority-based task organization
- Demo mobile number and OTP authentication
- Protected application routes
- Persistent login session
- Logout functionality
- LocalStorage-based task persistence

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS3 | Styling and responsive design |
| React Router DOM | Application routing |
| React Context API | Global state management |
| LocalStorage | Client-side data persistence |
| Lucide React | UI icons |
| ESLint | Code quality |
| Git and GitHub | Version control |

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── layouts/
├── pages/
├── services/
├── styles/
├── utils/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Isha426/karyachakra-web.git
```

Navigate to the project directory:

```bash
cd karyachakra-web
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## Demo Authentication

The application uses simulated mobile number and OTP authentication for demonstration purposes.

No real SMS messages are sent. Demo credentials are configured internally in `src/services/authService.js`.

## Available Commands

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Application Architecture

The application uses reusable React components, React Router for navigation, and separate authentication and task contexts for shared state management.

Task data and demo login sessions are persisted using browser LocalStorage.

## Project Scope and Limitations

This project is a frontend prototype of the KaryaChakra mobile application.

- Uses mock employee and task data.
- Does not require a backend server.
- Does not implement real OTP or SMS verification.
- Client-side authentication is intended for demonstration only.
- Additional navigation modules are placeholders.
- Data is stored locally in the browser.

## Project Status

Core frontend functionality implemented. ESLint and production build validation passed.

## Developed By

Isha Kulkarni

GitHub: https://github.com/Isha426