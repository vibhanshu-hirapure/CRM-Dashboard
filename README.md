# 🚀 NexusCRM — Full-Stack CRM Dashboard

A modern and responsive **Customer Relationship Management (CRM)** application built using **React.js, FastAPI, Python, and MongoDB Atlas**.

NexusCRM helps businesses efficiently manage leads, track deal pipelines, monitor sales performance, schedule follow-ups, and maintain customer interactions through a clean and intuitive dashboard.

---

## ✨ Features

### 🔐 Authentication & Security
- Secure User Signup and Login.
- JWT-based Authentication.
- Password Hashing using Bcrypt.
- 7-Day JWT Session Persistence.

### 📊 Dashboard & Analytics
- Real-time KPI Analytics.
- Total Leads Tracking.
- Pipeline Value Monitoring.
- Revenue Won Calculation.
- Win Rate Analytics.

### 📋 Lead Management
- Create, Update, and Manage Leads.
- Priority Classification (Hot, Warm, Cold).
- Custom Follow-up Date Picker.
- Duplicate Phone Number Detection.
- Pending Follow-up Alerts.

### 🔄 Dual Pipeline Views
- **Table View:** Filterable and organized lead listing.
- **Kanban Board:** Visualize leads across different stages:
  - New
  - Contacted
  - Qualified
  - Won

### 📱 Customer Communication
- Activity Notes for Each Lead.
- Call and Meeting History.
- One-Click WhatsApp Integration.

### 📁 Data Management
- Export All Leads to CSV.
- Downloadable Reports.
- Organized Customer Records.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS3 |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Authentication | JWT, PyJWT, Passlib, Bcrypt |
| Database | MongoDB Atlas |
| Database Driver | PyMongo |
| API Communication | REST API |

---

## 📂 Project Structure

```text
CRM/
│
├── backend/
│   ├── auth.py
│   ├── database.py
│   ├── main.py
│   └── .env
│
├── src/
│   ├── components/
│   │   ├── AuthLayout.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DatePickerPopup.jsx
│   │   ├── ForgotPasswordModal.jsx
│   │   ├── LoginForm.jsx
│   │   ├── SignupForm.jsx
│   │   └── SocialAuthButtons.jsx
│   │
│   ├── api.js
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
└── package.json
```

---

## ⚙️ Getting Started

Follow these steps to run NexusCRM locally.

### 1. Clone the Repository

```bash
git clone https://github.com/vibhanshu-hirapure/CRM-Dashboard.git

cd CRM-Dashboard
```

### 2. Backend Setup (FastAPI + Python)

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install fastapi uvicorn "pymongo[srv]" pyjwt "passlib[bcrypt]" python-dotenv
```

### 3. Environment Variables

Create a `.env` file inside the `backend/` directory.

Add the following configuration:

```env
MONGO_URL=your_mongodb_atlas_connection_string
DATABASE_NAME=nexus_crm
SECRET_KEY=your_32_character_secret_key
```

**Note:** Replace the placeholder values with your actual MongoDB Atlas connection string and a secure secret key. Never upload your `.env` file to GitHub.

### 4. Run the Backend Server

Inside the backend directory, execute:

```bash
uvicorn main:app --reload
```

Backend server will start at:

```text
http://127.0.0.1:8000
```

FastAPI Swagger Documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup (React + Vite)

Open a new terminal in the project root directory.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:5173
```

---

## 🔒 Security

- Passwords are securely hashed using Bcrypt.
- JWT tokens are used for authentication.
- Sensitive environment variables are stored in `.env`.
- `.env` files should be excluded from version control using `.gitignore`.

---

## 🚀 Future Improvements

- Advanced Sales Reports and Analytics.
- Email Notifications and Reminders.
- Role-Based Access Control (RBAC).
- Advanced Lead Filtering and Search.
- CRM Performance Optimization.

---

## 👨‍💻 Author

**Vibhanshu Hirapure**

- GitHub: [@vibhanshu-hirapure](https://github.com/vibhanshu-hirapure)
- LinkedIn: [Vibhanshu Hirapure](https://linkedin.com/in/vibhanshu-hirapure)

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!

**Built with ❤️ using React, FastAPI, and MongoDB.**
```

---

### 📤 Push README to GitHub

After saving the file as `README.md`, run these commands:

```bash
git add README.md

git commit -m "Update NexusCRM README"

git push origin fullstack-crm
```
