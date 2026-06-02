# AI Notes System

AI Notes System is a full-stack web application built using Laravel and React.js.  
Users can create, edit, delete, and manage notes efficiently.  
The project is designed with clean UI, REST API architecture, and AI-ready features for future enhancements like automatic note summarization.

---

# Tech Stack

## Frontend
- React.js
- Axios
- CSS3

## Backend
- Laravel 12
- REST API
- MySQL

## Database
- MySQL (phpMyAdmin)

---

# Features

- Create Notes
- Read Notes
- Update Notes
- Delete Notes
- REST API Integration
- Responsive UI
- Pagination
- Clean Architecture
- AI Summary Ready Structure

---

# Project Structure

```bash
ai-notes-system/
│
├── backend/          # Laravel Backend API
│
├── frontend/         # React Frontend
│
└── README.md
```

---

# Backend Setup (Laravel)

## Step 1: Open Backend Folder

```bash
cd backend
```

---

## Step 2: Install Dependencies

```bash
composer install
```

---

## Step 3: Configure Environment File

Copy `.env.example` to `.env`

```bash
cp .env.example .env
```

---

## Step 4: Generate Application Key

```bash
php artisan key:generate
```

---

## Step 5: Configure Database

Open `.env`

Update database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ai_notes
DB_USERNAME=root
DB_PASSWORD=
```

---

## Step 6: Create Database

Open:

```text
http://localhost/phpmyadmin
```

Create database:

```text
ai_notes
```

---

## Step 7: Run Migrations

```bash
php artisan migrate
```

---

## Step 8: Start Laravel Server

```bash
php artisan serve
```

Backend URL:

```text
http://127.0.0.1:8000
```

---

# Frontend Setup (React)

## Step 1: Open Frontend Folder

```bash
cd frontend
```

---

## Step 2: Install Dependencies

```bash
npm install
```

---

## Step 3: Start React App

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# API Endpoints

## Get All Notes

```http
GET /api/notes
```

---

## Create Note

```http
POST /api/notes
```

Body:

```json
{
  "title": "My Note",
  "content": "This is note content"
}
```

---

## Update Note

```http
PUT /api/notes/{id}
```

---

## Delete Note

```http
DELETE /api/notes/{id}
```

---

# Testing API

Use:

- Postman
- Thunder Client
- Insomnia

---

# Screenshots

## Home Page

(Add project screenshot here)

---

# Future Improvements

- AI Note Summary
- Authentication
- JWT Login
- Search Notes
- Dark Mode
- File Upload
- Voice Notes

---

# Author

Deepak Keshri

Frontend Developer | React.js Developer

---

# License

This project is for educational and assessment purposes.