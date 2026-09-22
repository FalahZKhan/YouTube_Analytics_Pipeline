from pathlib import Path
import pandas as pd

SCRIPT_DIR = Path(__file__).parent  # scripts/
DATA_DIR = SCRIPT_DIR.parent / 'data'  # data/
OUTPUT_DIR = DATA_DIR

input_file = DATA_DIR / '14_youtube_video_popularity.csv'
output_file = OUTPUT_DIR / 'youtube_popularity_data.csv'

# Read the CSV
df = pd.read_csv(input_file)
print(f"Loaded data: {df.shape[0]} rows, {df.shape[1]} columns")
print(f"Original columns: {list(df.columns)}")

# Drop unnecessary columns
columns_to_drop = ['length', 'title', 'video_id']
existing_columns = [col for col in columns_to_drop if col in df.columns]

if existing_columns:
    df = df.drop(existing_columns, axis=1)
    print(f"Dropped columns: {existing_columns}")
else:
    print("Warning: None of the specified columns found in dataset")

# Save cleaned data
output_file.parent.mkdir(parents=True, exist_ok=True)
df.to_csv(output_file, index=False)

print(f"Cleaned data saved: {output_file.name}")
print(f"Final shape: {df.shape[0]} rows, {df.shape[1]} columns")
print(f"Final columns: {list(df.columns)}")