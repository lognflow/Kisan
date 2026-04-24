# Kisan: Indian Farmer Empowerment Platform 🌾

Kisan is a comprehensive full-stack web application designed to empower Indian farmers by providing real-time market data, government scheme awareness, AI-driven crop advisory, and a peer-to-peer marketplace.

## 🚀 Features

-   **📈 Real-time Market Trends**: Interactive line charts showing 30-day historical APMC market prices for various commodities.
-   **🔐 Secure Authentication**: Role-based access for Farmers, Buyers, and Agriculture Experts.
-   **🏛️ Government Schemes**: Up-to-date information on eligibility and application links for national agricultural schemes.
-   **🛒 Farmer Marketplace**: A dedicated space for farmers to list their produce with image uploads and for buyers to browse local crops.
-   **🧠 AI Advisory**: 
    *   **Crop Recommendation**: Get AI suggestions based on soil pH, temperature, and rainfall.
    *   **Disease Detection**: Upload plant leaf images for automated disease diagnosis and treatment suggestions.
-   **👤 User Profiles**: Role-specific profile management with personal and agricultural details.

## 🛠️ Tech Stack

-   **Frontend**: React, Vite, Axios, Recharts, Lucide Icons.
-   **Backend**: Django, Django REST Framework, Simple JWT (Auth), Pillow (Image processing).
-   **Database**: SQLite (default).

## 📥 Local Setup Instructions

### 1. Prerequisites
*   Python 3.10+
*   Node.js 18+
*   npm or yarn

### 2. Backend Setup (Django)
```bash
cd backend
# Create a virtual environment
python -m venv venv
# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Seed mock data (Optional but recommended)
python manage.py shell < populate_db.py
python manage.py shell < populate_history.py

# Start the server
python manage.py runserver
```
The backend will be running at `http://localhost:8000`.

### 3. Frontend Setup (React/Vite)
```bash
cd frontend
# Install dependencies
npm install

# Start the development server
npm run dev
```
The frontend will be running at `http://localhost:5173`.

## 📁 Project Structure

```text
Kisan/
├── backend/            # Django Project
│   ├── config/         # Settings and root URLs
│   ├── core/           # Schemes and Market data logic
│   ├── marketplace/    # Product listings and media
│   ├── users/          # Auth and Profiles
│   └── media/          # Uploaded product images
└── frontend/           # React App
    ├── src/
    │   ├── context/    # Auth state management
    │   ├── pages/      # All main views
    │   └── components/ # Reusable UI elements
    └── public/
        └── images/     # Assets and generated visuals
```

## 📝 Usage
1.  **Register/Login**: Start by creating an account. Choose your role (Farmer, Buyer, or Expert).
2.  **Dashboard**: View summarized weather, market prices, and schemes.
3.  **Market Trends**: Click on "View Detailed Trends" to see price history graphs.
4.  **Marketplace**: List your products or browse what's available. Remember to upload a clear image!
5.  **AI Advisory**: Use the forms to get recommendations or diagnose crop issues.

---
*Built with ❤️ for Indian Agriculture.*
