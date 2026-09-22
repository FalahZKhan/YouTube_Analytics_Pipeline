from pathlib import Path
from sklearn.linear_model import LinearRegression
import pandas as pd
from sklearn.model_selection import train_test_split
import pickle


SCRIPT_DIR = Path(__file__).parent  # scripts/
DATA_DIR = SCRIPT_DIR.parent / 'data'  # data/

df = pd.read_csv(DATA_DIR / 'youtube_popularity_data.csv')


X = df[['tags_count', 'duration_sec']]
y = df['views']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

lr_model = LinearRegression()
lr_model.fit(X_train, y_train)

# Save model to script directory
model_path = SCRIPT_DIR / 'youtube_predictor.pkl'
pickle.dump(lr_model, open(model_path, 'wb'))

print(f"Model saved to {model_path}")
print(f"Train score: {lr_model.score(X_train, y_train):.4f}")
print(f"Test score: {lr_model.score(X_test, y_test):.4f}")