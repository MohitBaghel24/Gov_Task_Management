# Government AI Task Management System (GAITMS)

A **modern, minimal, and professional** task management web application for government officers, forest departments, administrative employees, and field workers. Built with **Next.js, Tailwind CSS, ShadCN UI, FastAPI, and PostgreSQL**.

---

## 🚀 Features

### **1. AI-Powered Task Management**
- **Voice/Text Input:** Create tasks using voice or text.
- **AI-Generated Previews:** Automatically extract deadlines, priorities, and assignees.
- **Hindi/English Translation:** Toggle between Hindi and English for task descriptions.

### **2. Government-Grade UI/UX**
- **Minimal & Professional:** Clean, formal design with soft neutral colors.
- **Mobile-First:** Works on low-end Android devices and tablets.
- **Dark Mode:** Elegant dark theme for low eye strain.

### **3. Workflow Management**
- **Dashboard:** Summary cards (Total Tasks, Pending, Completed, etc.).
- **Task Creation:** Assign tasks to employees with deadlines and priorities.
- **Reports & Analytics:** Export data to CSV/PDF and generate printable reports.
- **Notifications:** Alerts for new tasks, deadlines, and updates.

### **4. Security & Compliance**
- **JWT Authentication:** Secure login for officers and employees.
- **Audit Logs:** Track task creation, updates, and completions.
- **Data Encryption:** Protect sensitive information.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS + ShadCN UI
- **Animations:** Framer Motion
- **Deployment:** Vercel

### **Backend**
- **Framework:** FastAPI (Python)
- **Database:** PostgreSQL
- **Authentication:** JWT
- **Deployment:** Render

---

## 📂 Project Structure
```
gaitms/
├── frontend/          # Next.js + Tailwind CSS + ShadCN UI
├── backend/           # FastAPI (Python) + PostgreSQL
├── database/          # SQL schemas and migrations
├── logs/              # Runtime logs
├── tests/             # Unit tests (Jest, Pytest)
└── README.md          # Setup guide
```

---

## 🚀 Getting Started

### **1. Clone the Repository**
```bash
git clone https://github.com/MohitBaghel24/Gov_Task_Management.git
cd Gov_Task_Management
```

### **2. Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

### **3. Backend Setup**
```bash
cd ../backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate   # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

### **4. Database Setup**
- Configure PostgreSQL and update the connection string in `backend/.env`.
- Run migrations:
  ```bash
  alembic upgrade head
  ```

---

## 🌐 Live Demo
- **Frontend:** [https://gaitms.vercel.app](https://gaitms.vercel.app)
- **Backend API Docs:** [https://gaitms-api.onrender.com/docs](https://gaitms-api.onrender.com/docs)

---

## 📸 Screenshots

### **1. Dashboard**
![Dashboard Preview](https://via.placeholder.com/600x400/1F4D3A/F5F7FA?text=GAITMS+Dashboard)

### **2. AI-Powered Task Creation**
![Task Creation Preview](https://via.placeholder.com/600x400/1B263B/C8A96B?text=AI+Task+Creation)

### **3. Mobile View**
![Mobile Preview](https://via.placeholder.com/300x600/F5F7FA/1F4D3A?text=Mobile+View)

---

## 📜 License
This project is licensed under the **MIT License**.