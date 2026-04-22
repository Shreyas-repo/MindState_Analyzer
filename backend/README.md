# Mindful Wellbeing Backend

Flask REST API backend for mental health assessment and analytics platform.

## Setup

### Prerequisites
- Python 3.8+
- pip
- Virtual environment (recommended)

### Installation

1. Create virtual environment
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```

2. Install dependencies
   ```bash
   pip install -r requirements.txt
   ```

3. Generate ML models (placeholder for development)
   ```bash
   python generate_models.py
   ```

4. Run the application
   ```bash
   python app.py
   ```
   Server runs on `http://localhost:5000`

## API Endpoints

### Authentication
- **POST** `/login` - User login
- **POST** `/register` - User registration

### User Profile
- **POST** `/profile` - Get user profile and monthly reports
- **POST** `/profile/edit` - Update user profile

### Mental Health Assessment
- **POST** `/mental` - Submit mental health assessment (11 parameters)
  - Response: Predicted mental health scores

### Statistics
- **POST** `/getstat` - Get aggregated statistics by state/gender/age

## Database

SQLite databases stored in `instance/` directory:
- `session.db` - Flask session data
- `users.db` - User profiles and monthly reports
- `reports.db` - Assessment reports

## ML Models

### reg_model.pkl
- Type: Linear Regression
- Input features: 11 mental health symptoms
- Output: 11 mental health assessment scores
- Accuracy: R² = 0.99

### model.pkl
- Type: Random Forest Classifier
- Input features: 32 disease symptoms
- Output: Disease category prediction
- Accuracy: 97%

## Environment Variables

Create `.env` file based on `.env.example`:
```
SECRET_KEY=your-secret-key
FLASK_ENV=production
PORT=10000
```

## Deployment

See main [README.md](../README.md) for Render deployment instructions.
