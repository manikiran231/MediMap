# MediMap – Smart Medicine Availability & Pharmacy Locator

**MediMap** is a full-stack MERN application designed to simplify how people access medicines by connecting them with nearby pharmacies in real time. Instead of visiting multiple stores or making endless calls, users can instantly **search for medicines, check availability, and locate the nearest pharmacy** — all in one place.

With the integration of an **AI-powered chatbot (via Ollama)**, MediMap goes beyond search by assisting users with **basic OTC medicine suggestions**, making healthcare access faster, smarter, and more convenient.

---

## 🚀 Why MediMap?

Finding essential medicines during urgent situations can be stressful and time-consuming. MediMap addresses this by:

* 📍 Providing **location-based pharmacy discovery**
* 🔍 Enabling **real-time medicine availability search**
* 🤖 Offering **AI assistance for OTC guidance**
* ⚡ Delivering **fast, distance-based smart results**

---

## ✨ Features

* 🔍 **Medicine Search** – Find medicines across multiple pharmacies instantly
* 📍 **Nearby Pharmacy Locator** – Discover pharmacies based on your current location
* 📊 **Smart Ranking System** – Results sorted by proximity and availability
* 🤖 **AI Chatbot Support** – Get OTC medicine suggestions using **Ollama (Local LLM)**
* 💻 **Responsive UI** – Clean and user-friendly interface for seamless navigation

---

## 🛠 Tech Stack

| Layer        | Technologies Used           |
| ------------ | --------------------------- |
| 🖥️ Frontend | React.js                    |
| 🔙 Backend   | Node.js, Express.js         |
| 🗄️ Database | MongoDB, Mongoose           |
| 🤖 AI Layer  | Ollama (Local LLM – Llama3) |
| ⚙️ Dev Tools | dotenv, Nodemon, CORS       |

---

## ⚙️ System Requirements

* Node.js (v16 or above)
* MongoDB (Local or Atlas)
* Modern Web Browser
* Ollama installed locally

---

## 📥 Installation Guide

### 1️⃣ Clone the Repositories

```bash
git clone https://github.com/manikiran993/frontend
git clone https://github.com/manikiran993/backend
```

---

### 2️⃣ Install Dependencies

Open terminals in both folders:

**Frontend**

```bash
cd frontend
npm install
```

**Backend**

```bash
cd backend
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection
OLLAMA_URL=http://localhost:11434
```

---

### 4️⃣ Setup Ollama (AI Chatbot)

Download from: https://ollama.com

Run the model:

```bash
ollama run llama3
```

---

### 5️⃣ Run the Application

**Backend**

```bash
npm start
```

**Frontend**

```bash
npm run dev
```

---

## 🌐 Project Repositories

* 🔗 Frontend: https://github.com/manikiran993/frontend
* 🔗 Backend: https://github.com/manikiran993/backend

---

## 🔮 Future Enhancements

* 🧾 Online medicine booking & reservations
* 📦 Pharmacy inventory management dashboard
* 📱 Mobile app support
* 🧠 Advanced AI diagnosis assistance (with safety constraints)

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 💡 Final Note

MediMap isn’t just a project — it’s a practical solution aimed at improving **medicine accessibility and healthcare convenience** using modern web technologies and AI.
