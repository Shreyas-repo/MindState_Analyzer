"""
Generate placeholder ML models for initial deployment.
Replace with real models from your friend later.
"""
import pickle
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestClassifier

# Create placeholder mental health regression model
# Takes 11 features (mental health symptoms), outputs predicted mental state scores
X_mental = np.random.rand(100, 11)
y_mental = np.random.rand(100, 11) * 100  # 11 output scores

reg_model = LinearRegression()
reg_model.fit(X_mental, y_mental)
with open('reg_model.pkl', 'wb') as f:
    pickle.dump(reg_model, f)
print("✓ Created reg_model.pkl")

# Create placeholder disease prediction model
# Takes 32 symptoms (if used), outputs disease prediction
X_disease = np.random.rand(100, 32)
y_disease = np.random.randint(0, 10, 100)  # 10 different diseases

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_disease, y_disease)
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)
print("✓ Created model.pkl")

print("\n✓ Models generated successfully!")
print("NOTE: These are placeholder models. Replace with real trained models later.")
