CRM Dashboard
A modern CRM dashboard frontend built with React.js and Vite.
The project includes an authentication interface and dashboard-focused
UI components, with reusable styling and interactive frontend elements.
Features
- Login and signup interfaces
- Forgot password modal
- Social authentication button component
- Dashboard preview interface
- Date picker popup component
- Responsive styling with CSS
- Component-based React structure
Note: This repository currently contains the frontend application.
Backend services, database connectivity, and live authentication
should only be considered implemented if they are configured
separately.

Tech Stack
- React.js --- UI development
- Vite --- Development server and build tool
- JavaScript (ES6+) --- Application logic
- CSS --- Styling
- ESLint --- Code linting
Project Structure
**CRM/
├── public/
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AuthLayout.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DashboardPreview.jsx
│   │   ├── DatePickerPopup.jsx
│   │   ├── ForgotPasswordModal.jsx
│   │   ├── LoginForm.jsx
│   │   ├── SignupForm.jsx
│   │   └── SocialAuthButtons.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── vite.config.js**
Getting Started
1. Clone the repository
git clone https://github.com/YOUR_USERNAME/CRM-Dashboard.git
Replace YOUR_USERNAME with your GitHub username.
2. Open the project folder
cd CRM-Dashboard
3. Install dependencies
npm install
4. Start the development server
npm run dev
Open the local URL shown in your terminal (usually
http://localhost:5173).
Available Scripts
  Command             Description
  npm run dev       Starts the Vite development server
npm run build     Creates a production build
npm run preview   Previews the production build
npm run lint      Runs ESLint checks
Build for Production
npm run build
The production-ready files are generated in the dist/ directory.
Contributing
Contributions and suggestions are welcome. You can fork the repository,
create a feature branch, and submit a pull request.
License
No license has been specified for this project yet.

    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  
