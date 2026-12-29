# 🤖 AgroWise AI

### An Intelligent Machine Learning-Based Crop Recommendation and Farm Advisory Platform

![AgroWise AI Home Page](screenshots/home_project.png) 

AgroWise AI is a full-stack intelligent agriculture platform developed to support data-driven crop selection using Machine Learning and agricultural data. The system analyses soil nutrients and environmental conditions to recommend suitable crops, helping users make more informed agricultural decisions.

The crop recommendation system processes key agricultural and environmental parameters, including nitrogen, phosphorus, potassium, temperature, humidity, soil pH, and rainfall. These inputs are analysed using a trained Machine Learning model to generate crop recommendations, prediction confidence scores, and the top three predicted crops.

Beyond Machine Learning-based prediction, AgroWise AI provides a complete web-based platform where users can create accounts, securely authenticate, manage their profiles, generate crop recommendations, and review their recommendation history. The application integrates a React frontend, FastAPI backend, MySQL database, JWT-based authentication, and a trained Machine Learning model into a complete end-to-end system.

---

## ✨ Features

* 🌱 Machine Learning-based crop recommendation
* 🤖 Crop predictions based on soil and environmental conditions
* 📊 Top three crop predictions with confidence scores
* 🧠 Trained and evaluated Machine Learning models
* 🔐 Secure user registration and authentication
* 🔑 JWT-based protected user sessions
* 📈 Personalised user dashboard and statistics
* 📋 Recommendation history for registered users
* 👤 User profile management
* 🔒 Password management and recovery
* 🌾 Crop information
* 🌦️ Farm advisory functionality
* 💻 Responsive and user-friendly web interface

---

## 🧠 Machine Learning Model

The crop recommendation system was developed using a supervised Machine Learning approach. The dataset was divided into training and testing sets, with 80% of the data used for training and 20% used for testing.

Three classification algorithms were trained and evaluated:

* **Random Forest Classifier**
* **K-Nearest Neighbors (KNN)**
* **Decision Tree Classifier**

The models were evaluated using **Accuracy, Precision, Recall, and F1 Score**. The best-performing model was selected based on accuracy and saved using Joblib for integration with the FastAPI backend.

The trained model also supports probability predictions, allowing AgroWise AI to provide the recommended crop together with confidence information and the top three crop predictions.

---

## 🌱 Crop Recommendation Inputs

The Machine Learning model uses the following agricultural and environmental features:

* **Nitrogen (N)**
* **Phosphorus (P)**
* **Potassium (K)**
* **Temperature**
* **Humidity**
* **Soil pH**
* **Rainfall**

These parameters are processed by the trained Machine Learning model to identify suitable crops based on the conditions provided by the user.

---

## 🛠️ Technology Stack

| Category | Technologies |
|:---|:---|
| 🎨 **Frontend** | React.js, React Router, Axios, Vite, CSS |
| ⚙️ **Backend** | Python, FastAPI, SQLAlchemy, Pydantic, REST API |
| 🧠 **AI & Machine Learning** | Scikit-learn, Pandas, NumPy, Joblib |
| 🔐 **Authentication & Security** | JWT Authentication, Password Hashing |
| 🗄️ **Database** | MySQL |
| 🔗 **API Communication** | RESTful APIs, Axios |
| 📦 **Development Tools** | Git, GitHub, Visual Studio Code |

---

## 📁 Project Structure

```text
AgroWise-AI/
│
├── backend/
│   ├── dataset/
│   ├── models/
│   ├── auth.py
│   ├── database.py
│   ├── main.py
│   ├── models_db.py
│   ├── train_model.py
│   ├── evaluate_model.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│
├── .gitignore
└── README.md
```

---

## 📸 Application Screenshots


### 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

### 🌱 Crop Recommendation

![Crop Recommendation](screenshots/recommendation.png)

---

### 🌦️ Farm Advisory

![Farm Advisory](screenshots/farm-advisory.png)

---

### 📋 Recommendation History

![Recommendation History](screenshots/history.png)

---

### 👤 User Profile

![User Profile](screenshots/profile.png)

---

## 🚀 About the Project

AgroWise AI demonstrates the practical integration of Artificial Intelligence and Machine Learning within a complete full-stack web application. The project combines data processing, predictive modelling, backend API development, database management, secure authentication, and modern frontend development to create an intelligent and accessible crop recommendation platform.

The application demonstrates how a trained Machine Learning model can be integrated into a real-world software system, allowing users to provide agricultural conditions and receive data-driven crop recommendations through a structured and user-friendly web interface.

---

⭐ **If you find this project useful or interesting, feel free to explore the repository and discover how AgroWise AI combines Artificial Intelligence, Machine Learning, and modern web technologies to support smarter agricultural decision-making.**
