import joblib
import pandas as pd


# ==========================================
# LOAD THE TRAINED MODEL
# ==========================================

print("\n========== LOADING TRAINED MODEL ==========")

model = joblib.load(
    "models/crop_recommendation_model.pkl"
)

print("Model loaded successfully!")


# ==========================================
# SAMPLE FARM CONDITIONS
# ==========================================

sample_data = pd.DataFrame(
    [[
        90,         # Nitrogen
        42,         # Phosphorus
        43,         # Potassium
        20.879744, # Temperature
        82.002744, # Humidity
        6.502985,  # pH
        202.935536 # Rainfall
    ]],
    columns=[
        "N",
        "P",
        "K",
        "temperature",
        "humidity",
        "ph",
        "rainfall"
    ]
)


# ==========================================
# MAKE PREDICTION
# ==========================================

print("\n========== MAKING PREDICTION ==========")

prediction = model.predict(sample_data)

print("Recommended crop:", prediction[0])

print("\nAgroWise AI prediction test completed successfully!")