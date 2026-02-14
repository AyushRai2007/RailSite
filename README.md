
# 🚆 RailSite

RailSite is a RESTful backend API for railway information built using **Node.js**, **Express.js**, and **MySQL**.

It allows users to:
- 🔎 Search trains between two stations
- 🚉 Autocomplete station names
- 🚦 Check live train status
- 🎫 Check PNR status
- ❤️ Verify API health

---

## 🧠 Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- cors
- morgan

---

## 📂 Project Structure

```

RailSite/
│
├── app.js              # Main server file
├── setup_db.js         # Database initialization script
├── schema.sql          # Database schema
├── seed.sql            # Sample data
├── package.json        # Dependencies and scripts
└── README.md

````

---

## ⚙️ Installation Guide

### 1️⃣ Clone Repository

```bash
git clone https://github.com/theakp03/RailSite.git
cd RailSite
````

### 2️⃣ Install Dependencies

```bash
npm install
```

---

## 🗄 Database Setup

### Step 1: Create Database

```sql
CREATE DATABASE railswift;
```

### Step 2: Create `.env` File

Create a `.env` file in the root directory:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=railswift
DB_PORT=3306
PORT=3000
```

### Step 3: Run Database Setup Script

```bash
node setup_db.js
```

This will:

* Create tables
* Insert sample data

---

## 🚀 Run Server

```bash
node app.js
```

Server will start at:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### ❤️ Health Check

```
GET /api/health
```

---

### 🚉 Station Autocomplete

```
GET /api/stations?q=<search_term>
```

Example:

```
/api/stations?q=del
```

---

### 🚆 Search Trains

```
GET /api/search-trains?from=<STATION_CODE>&to=<STATION_CODE>&date=<YYYY-MM-DD>
```

Example:

```
/api/search-trains?from=NDLS&to=BCT&date=2026-02-14
```

---

### 🚦 Live Train Status

```
GET /api/live-status?train=<train_number>&date=<YYYY-MM-DD>
```

---

### 🎫 PNR Status

```
GET /api/pnr/:pnr
```

Example:

```
/api/pnr/1234567890
```

---

## 📦 Dependencies

```json
{
  "express": "^4.x",
  "mysql2": "^3.x",
  "dotenv": "^16.x",
  "cors": "^2.x",
  "morgan": "^1.x"
}
```

---

## 🛠 Future Improvements

* Authentication system
* Frontend integration
* Real railway API integration
* Cloud deployment (AWS / Render / Railway)

---

## 👨‍💻 Author

Akash Pandey
GitHub: [https://github.com/theakp03](https://github.com/theakp03)

---

## 📜 License

This project is licensed under the MIT License.



