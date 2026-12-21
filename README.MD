# Full-Stack Todo List Application

Full-stack task management application featuring user authentication and CRUD (Create, Read, Update, Delete) functionality for managing daily tasks.

## Tech Stack

* **Frontend:** React.js, React Router
* **Backend:** Python, Flask (RESTful API)

## Features

* **User Authentication:** Secure user registration, login, and logout functionality.
* **Todo Management (CRUD):** Create new tasks, view existing tasks, update/edit task status or details, and delete tasks.

---

## Local Setup & Installation (Linux)

### Prerequisites
Ensure you have the following installed on your system before proceeding:
* **Node.js & npm**
* **Python 3.10+**
* **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/tanzilrasheed/todo_list_full_stack.git
cd todo_list_full_stack
```

### 2. Run the Application
You will need **two separate terminal windows** open inside the root project directory (i.e. `todo_list_full_stack`) to run the backend and frontend servers simultaneously.

#### Terminal 1: Start the Flask Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
flask --app todo_app run
```

#### Terminal 2: Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```