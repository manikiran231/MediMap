# MediMap – Medicine Availability & Pharmacy Locator

## 📌 Project Description

MediMap is a MERN-based web application that helps users find nearby pharmacies and check the availability of medicines in real-time. It also includes an AI chatbot for suggesting OTC medicines.

---

## 🚀 Features

* 🔍 Search medicines across multiple pharmacies
* 📍 Find nearest pharmacy using location
* 🤖 AI chatbot support (powered by Ollama)
* 📊 Smart ranking based on distance
* 💻 User-friendly interface

---

## 🛠️ Technologies Used

* Frontend: React.js
* Backend: Node.js, Express.js
* Database: MongoDB
* AI Chatbot: Ollama (Local LLM)

---

## ⚙️ System Requirements

* Node.js (v16 or above)
* MongoDB
* Internet browser
* Ollama installed

---

## 📥 Installation Steps

### 1. Install Dependencies

Open terminal in both folders:

Frontend:
npm install

Backend:
npm install

---

### 2. Setup Environment Variables

Create a `.env` file in backend folder:

Example:
MONGO_URI=your_mongodb_connection
OLLAMA_URL=http://localhost:11434

---

### 3. Install Ollama

Download and install from:
https://ollama.com

Run model:
ollama run llama3

---

### 4. Run the Project

Backend:
npm start

Frontend:
npm run dev

---

## 🌐 GitHub Repository Links

Frontend: https://github.com/Mr-Abdullah-Shaik/MediMap_frontend
Backend: https://github.com/Mr-Abdullah-Shaik/MediMap_backend

---

## ⚠️ Notes

* node_modules folder is not included to reduce size
* Install dependencies using npm install
* Ollama must be running for chatbot functionality

