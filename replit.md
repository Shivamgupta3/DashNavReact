# Admin Dashboard

A clean and responsive admin dashboard template built with React.js and JavaScript.

## Overview
This is a fully functional admin dashboard with sidebar navigation, theme switching, and real-time data updates. The dashboard provides a professional interface for managing applications with essential pages and interactive components.

## Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes with persistent state
- **Sidebar Navigation**: Fixed sidebar with collapsible functionality
- **Real-time Updates**: Live data updates on the dashboard
- **Interactive Components**: Clickable cards, forms, and buttons with feedback
- **Toast Notifications**: User feedback for actions and state changes

## Current Pages
1. **Home**: Dashboard overview with live statistics and quick actions
2. **Profile**: User profile management with editable fields
3. **Logout**: Confirmation page for signing out

## Architecture
- **Frontend**: React.js with JavaScript (converted from TypeScript)
- **Styling**: Tailwind CSS with shadcn/ui components
- **Routing**: Wouter for client-side navigation
- **State Management**: React hooks (useState, useEffect)
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React for consistent iconography

## User Preferences
- Language: JavaScript (converted from TypeScript as requested)
- Framework: React.js with functional components
- Styling: Minimal, clean design with Tailwind CSS
- Responsiveness: Mobile-first responsive design

## Recent Changes
- Successfully converted all TypeScript files to JavaScript
- Enhanced functionality with real-time data updates
- Added interactive elements and user feedback
- Implemented proper state management
- Added toast notifications for better UX

## Project Structure
```
client/src/
├── components/
│   ├── app-sidebar.jsx        # Main navigation sidebar
│   ├── theme-toggle.jsx       # Dark/light theme switcher
│   └── ui/                    # shadcn/ui components
├── pages/
│   ├── home.jsx              # Dashboard overview
│   ├── profile.jsx           # User profile management
│   ├── logout.jsx            # Logout confirmation
│   └── not-found.jsx         # 404 error page
├── App.jsx                   # Main application component
└── main.jsx                  # Application entry point
```

## Development Status
✅ Responsive layout with sidebar navigation
✅ Theme switching functionality
✅ Interactive dashboard with real-time updates
✅ Profile management with form validation
✅ JavaScript conversion completed
✅ Toast notifications implemented
✅ Proper error handling and user feedback