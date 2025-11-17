# 📸 Image Upload System

**A Full-Stack Assignment (React + TypeScript + Tailwind + Node.js)**

This project is a full-stack image upload system built to demonstrate clean architecture, modular code, UI/UX consistency, and API integration.

## ✨ Features

Users can:
- 📤 Upload images
- 👁️ Preview uploaded images
- ⏳ See progress during upload
- 🗑️ Delete images

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Multer** - File upload middleware
- **UUID** - Unique identifier generation

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **PNPM** 

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Vishesh-21/fullstack-image-uploader.git
cd fullstack-image-uploader
```

### 2️⃣ Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
pnpm install
```

Start the backend server:

```bash
pnpm start
```

✅ Backend will run on: **http://localhost:5000**

### 3️⃣ Frontend Setup

Open a new terminal, navigate to the frontend directory and install dependencies:

```bash
cd frontend
pnpm install
```

Start the development server:

```bash
pnpm run dev
```

✅ Frontend will run on: **http://localhost:5173**

## 🎯 Usage

1. Open your browser and navigate to **http://localhost:5173**
2. Click on the upload button to select an image
3. Watch the upload progress bar
4. View the uploaded image preview
5. Delete images using the delete button

---

## 🔧 API Endpoints

### Upload Image
- **POST** `/api/upload`
- **Body**: `multipart/form-data` with image file
- **Response**: Image metadata including URL and ID

### Delete Image
- **DELETE** `/api/images/:id`
- **Response**: Success/failure message

### Get All Images
- **GET** `/api/images`
- **Response**: Array of uploaded images

---

## 🎨 Key Features Implementation

### Progress Tracking
Real-time upload progress displayed using a progress bar

### Image Preview
Instant preview of uploaded images before and after upload

### Error Handling
Comprehensive error handling for failed uploads and network issues

### Responsive Design
Mobile-friendly interface built with Tailwind CSS

---

## 🐛 Troubleshooting

### Port Already in Use
If port 5000 or 5173 is already in use, you can change the port in the configuration files.

### Upload Fails
Check file size limits and supported file types in the backend configuration.

---

## 👨‍💻 Author

Vishu Verma

---

## 🙏 Acknowledgments

- React Documentation
- Express.js Documentation
- Tailwind CSS Documentation