import pandas as pd

# Load the dataset
df = pd.read_csv("dataset/Crop_recommendation.csv")

print("\n========== DATASET PREVIEW ==========")
print(df.head())

print("\n========== DATASET SHAPE ==========")
print("Rows:", df.shape[0])
print("Columns:", df.shape[1])

print("\n========== COLUMN NAMES ==========")
print(df.columns.tolist())

print("\n========== DATA TYPES ==========")
print(df.dtypes)

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

print("\n========== DUPLICATE ROWS ==========")
print("Duplicates:", df.duplicated().sum())

print("\n========== NUMBER OF UNIQUE CROPS ==========")
print(df["label"].nunique())

print("\n========== CROP CATEGORIES ==========")
print(sorted(df["label"].unique()))

print("\n========== RECORDS PER CROP ==========")
print(df["label"].value_counts().sort_index())

print("\n========== STATISTICAL SUMMARY ==========")
print(df.describe())