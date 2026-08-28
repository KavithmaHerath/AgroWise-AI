import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay
)

import matplotlib.pyplot as plt


# ==========================================
# LOAD DATASET
# ==========================================

print("\n========== LOADING DATASET ==========")

df = pd.read_csv("dataset/cleaned_crop_data.csv")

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


# ==========================================
# RECREATE THE SAME TEST SPLIT
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("Testing records:", len(X_test))


# ==========================================
# LOAD SAVED MODEL
# ==========================================

print("\n========== LOADING MODEL ==========")

model = joblib.load(
    "models/crop_recommendation_model.pkl"
)

print("Model loaded successfully!")


# ==========================================
# MAKE PREDICTIONS
# ==========================================

print("\n========== MAKING PREDICTIONS ==========")

y_pred = model.predict(X_test)


# ==========================================
# CALCULATE ACCURACY
# ==========================================

accuracy = accuracy_score(
    y_test,
    y_pred
)

print("\n========== MODEL ACCURACY ==========")

print(
    f"Random Forest Accuracy: "
    f"{accuracy:.4f}"
)

print(
    f"Accuracy Percentage: "
    f"{accuracy * 100:.2f}%"
)


# ==========================================
# CLASSIFICATION REPORT
# ==========================================

print("\n========== CLASSIFICATION REPORT ==========")

report = classification_report(
    y_test,
    y_pred,
    zero_division=0
)

print(report)


# ==========================================
# CONFUSION MATRIX
# ==========================================

print("\n========== CREATING CONFUSION MATRIX ==========")

cm = confusion_matrix(
    y_test,
    y_pred
)

display = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=model.classes_
)

fig, ax = plt.subplots(
    figsize=(14, 14)
)

display.plot(
    ax=ax,
    xticks_rotation=90,
    values_format="d"
)

plt.title(
    "AgroWise AI - Crop Recommendation Confusion Matrix"
)

plt.tight_layout()

plt.savefig(
    "models/confusion_matrix.png",
    dpi=300
)

plt.close()

print(
    "Confusion matrix saved to: "
    "models/confusion_matrix.png"
)


# ==========================================
# SAVE CLASSIFICATION REPORT
# ==========================================

with open(
    "models/classification_report.txt",
    "w"
) as file:

    file.write(
        "AgroWise AI - Random Forest Model Evaluation\n"
    )

    file.write(
        "=" * 50 + "\n\n"
    )

    file.write(
        f"Accuracy: {accuracy:.4f}\n"
    )

    file.write(
        f"Accuracy Percentage: {accuracy * 100:.2f}%\n\n"
    )

    file.write(
        "Classification Report:\n\n"
    )

    file.write(report)


print(
    "Classification report saved to: "
    "models/classification_report.txt"
)


print(
    "\nAgroWise AI model evaluation completed successfully!"
)