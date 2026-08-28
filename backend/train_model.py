import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score
)


# ==========================================
# 1. LOAD THE CLEANED DATASET
# ==========================================

print("\n========== LOADING DATASET ==========")

df = pd.read_csv("dataset/cleaned_crop_data.csv")

print("Dataset loaded successfully!")
print("Dataset shape:", df.shape)


# ==========================================
# 2. SEPARATE FEATURES AND TARGET
# ==========================================

print("\n========== PREPARING FEATURES ==========")

feature_columns = [
    "N",
    "P",
    "K",
    "temperature",
    "humidity",
    "ph",
    "rainfall"
]

X = df[feature_columns]
y = df["label"]

print("Input features:")
print(feature_columns)

print("\nTarget:")
print("label")


# ==========================================
# 3. SPLIT DATA INTO TRAINING AND TESTING
# ==========================================

print("\n========== SPLITTING DATA ==========")

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("Training records:", X_train.shape[0])
print("Testing records:", X_test.shape[0])


# ==========================================
# 4. CREATE MACHINE LEARNING MODELS
# ==========================================

print("\n========== CREATING MODELS ==========")

models = {
    "Random Forest": RandomForestClassifier(
        n_estimators=200,
        random_state=42
    ),

    "K-Nearest Neighbors": KNeighborsClassifier(
        n_neighbors=5
    ),

    "Decision Tree": DecisionTreeClassifier(
        random_state=42
    )
}


# ==========================================
# 5. TRAIN AND EVALUATE MODELS
# ==========================================

print("\n========== TRAINING MODELS ==========")

results = {}

for name, model in models.items():

    print(f"\nTraining {name}...")

    # Train model
    model.fit(X_train, y_train)

    # Make predictions
    y_pred = model.predict(X_test)

    # Calculate evaluation metrics
    accuracy = accuracy_score(y_test, y_pred)

    precision = precision_score(
        y_test,
        y_pred,
        average="weighted",
        zero_division=0
    )

    recall = recall_score(
        y_test,
        y_pred,
        average="weighted",
        zero_division=0
    )

    f1 = f1_score(
        y_test,
        y_pred,
        average="weighted",
        zero_division=0
    )

    results[name] = {
        "model": model,
        "accuracy": accuracy,
        "precision": precision,
        "recall": recall,
        "f1_score": f1
    }

    print(f"Accuracy:  {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall:    {recall:.4f}")
    print(f"F1 Score:  {f1:.4f}")


# ==========================================
# 6. FIND THE BEST MODEL
# ==========================================

print("\n========== MODEL COMPARISON ==========")

for name, result in results.items():
    print(
        f"{name}: "
        f"Accuracy={result['accuracy']:.4f}, "
        f"Precision={result['precision']:.4f}, "
        f"Recall={result['recall']:.4f}, "
        f"F1={result['f1_score']:.4f}"
    )


best_model_name = max(
    results,
    key=lambda name: results[name]["accuracy"]
)

best_model = results[best_model_name]["model"]

print("\n========== BEST MODEL ==========")
print("Best model:", best_model_name)
print(
    f"Best accuracy: "
    f"{results[best_model_name]['accuracy']:.4f}"
)


# ==========================================
# 7. SAVE THE BEST MODEL
# ==========================================

model_path = "models/crop_recommendation_model.pkl"

joblib.dump(best_model, model_path)

print("\n========== MODEL SAVED ==========")
print("Saved model to:", model_path)

print("\nAgroWise AI model training completed successfully!")