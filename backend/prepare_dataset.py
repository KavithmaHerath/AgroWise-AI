import pandas as pd

# Load original dataset
df = pd.read_csv("dataset/Crop_recommendation.csv")

print("Original dataset shape:", df.shape)

# Remove extra spaces from column names
df.columns = df.columns.str.strip()

# Remove duplicate rows
df = df.drop_duplicates()

# Remove rows containing missing values
df = df.dropna()

# Make sure the label column contains clean text
df["label"] = df["label"].astype(str).str.strip().str.lower()

# Save cleaned dataset
output_path = "dataset/cleaned_crop_data.csv"
df.to_csv(output_path, index=False)

print("\nDataset preparation completed successfully!")
print("Cleaned dataset shape:", df.shape)
print("Saved to:", output_path)

print("\nMissing values:")
print(df.isnull().sum())

print("\nDuplicate rows:")
print(df.duplicated().sum())

print("\nNumber of crop categories:")
print(df["label"].nunique())