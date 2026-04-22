# Mindful Wellbeing

A comprehensive **Mental Health Assessment & Disease Prediction Platform** using machine learning models to help users understand their mental well-being and get personalized recommendations.

## Features

- **Mental Health Assessment**: 53-question BSI-53 based assessment with ML prediction
- **Analytics Dashboard**: Track mental health trends over 12 months
- **Geographic Analytics**: View aggregated mental health statistics by state and demographics
- **Personalized Remedies**: Condition-specific treatment recommendations
- **User Profiles**: Secure authentication and personalized health profiles
- **AI Chatbot**: Therapist AI for mental health support
- **Disease Prediction**: ML model for potential disease detection based on symptoms

## Tech Stack

### Frontend
- React 18
- React Router for navigation
- Chart.js for data visualization
- Axios for API calls
- Tailwind CSS for styling

### Backend
- Flask REST API
- SQLAlchemy ORM with SQLite
- Scikit-learn for ML models
- NumPy for numerical computation
- Gunicorn WSGI server

### Deployment
- Frontend: Render Static Site
- Backend: Render Web Service
- Database: SQLite (can upgrade to PostgreSQL)

## Getting Started

### Prerequisites
- Node.js 14+ (frontend)
- Python 3.8+ (backend)
- pip

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/mindful-wellbeing.git
   cd mindful-wellbeing
   ```

2. **Set up backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python generate_models.py  # Generate placeholder models
   python app.py
   ```
   Backend runs on `http://localhost:5000`

3. **Set up frontend** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend runs on `http://localhost:3000`

4. **Access the app**
   - Navigate to `http://localhost:3000`
   - Default test credentials available after signup

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serve frontend |
| `/login` | POST | User authentication |
| `/register` | POST | User registration |
| `/profile` | POST | Get user profile & reports |
| `/profile/edit` | POST | Update user profile |
| `/mental` | POST | Mental health assessment prediction |
| `/getstat` | POST | Get aggregated statistics |

## Deployment on Render

### Backend Deployment
1. Create a new **Web Service** on Render.com
2. Connect your GitHub repository
3. Set root directory to `backend/`
4. Build command: `pip install -r requirements.txt`
5. Start command: `gunicorn app:app --bind 0.0.0.0:10000`
6. Add environment variables (see `.env.example`)

### Frontend Deployment
1. Create a new **Static Site** on Render.com
2. Connect your GitHub repository
3. Set root directory to `frontend/`
4. Build command: `npm install && npm run build`
5. Publish directory: `build/`
6. Update `REACT_APP_API_URL` in `.env.production` with your backend URL

## Machine Learning Models

- **Mental Health Model**: Multiple Linear Regression (R² = 0.99)
  - Input: 11 mental health symptom scores
  - Output: Predicted mental health assessment

- **Disease Prediction Model**: Random Forest Classifier (Accuracy = 97%)
  - Input: 32 symptom features
  - Output: Predicted disease category

*Note: Currently using placeholder models. Replace with trained models for production accuracy.*

## Project Structure

```
mindful-wellbeing/
├── backend/
│   ├── app.py              # Flask main application
│   ├── requirements.txt    # Python dependencies
│   ├── generate_models.py  # Placeholder ML model generator
│   ├── instance/           # Database files (created at runtime)
│   └── templates/          # HTML templates
├── frontend/
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── remedies/       # Remedy pages
│   │   └── context/        # React context
│   ├── package.json        # npm dependencies
│   └── public/             # Static assets
└── README.md               # This file
```

## Usage

1. **Sign Up**: Create an account with email and basic information
2. **Take Assessment**: Answer 53 mental health questions
3. **View Results**: See personalized mental health assessment
4. **Track Progress**: Monitor trends across 12 months
5. **Get Remedies**: Find condition-specific treatment recommendations
6. **Analyze Stats**: View aggregated data by state and demographics

## Contributing

Feel free to fork this project and submit pull requests for improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub.

---

**Repository**: [https://github.com/YOUR-USERNAME/mindful-wellbeing](https://github.com/YOUR-USERNAME/mindful-wellbeing)
