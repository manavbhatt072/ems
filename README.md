# EMS Pro - Employee Management System

A full-stack Employee Management System built with React (Frontend), Spring Boot (Backend), and H2 (Database).

## 🚀 Getting Started

### Prerequisites

*   **Java 17** or higher
*   **Node.js 18** or higher
*   **Maven** (Optional, for building the backend)

---

### 🛠️ Backend Setup (Spring Boot)

1.  Navigate to the `backend` folder:
    ```bash
    cd backend
    ```
2.  Run the application using Maven:
    ```bash
    mvn spring-boot:run
    ```
    *Note: If you don't have Maven installed, you can download it from [maven.apache.org](https://maven.apache.org/download.cgi).*

The backend will start on **http://localhost:8080**.
The H2 Console is available at **http://localhost:8080/h2-console** (JDBC URL: `jdbc:h2:mem:ems_db`).

---

### 💻 Frontend Setup (React + Vite)

1.  Navigate to the root directory.
2.  Install dependencies (if not already done):
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

The frontend will start on **http://localhost:5173**.

## ✨ Features

*   **Modern UI**: Sleek design with premium animations using Framer Motion.
*   **Full CRUD**: Add, View, Update, and Delete employees.
*   **Responsive**: Works on desktop and mobile.
*   **Immediate DB**: Uses H2 in-memory database, no MySQL setup required (but easily switchable in `application.properties`).

## 🎨 Brand Colors

*   Primary: `#FD6941` (Vibrant Orange)
*   Secondary: `#1E293B` (Slate Dark)
