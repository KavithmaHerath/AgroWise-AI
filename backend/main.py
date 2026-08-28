from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    status
)

from fastapi.middleware.cors import CORSMiddleware

from pydantic import (
    BaseModel,
    Field,
    EmailStr,
    field_validator
)

from sqlalchemy.orm import Session
from sqlalchemy import func

import joblib
import pandas as pd

from database import (
    get_db,
    Base,
    engine
)

from models_db import (
    CropRecommendation,
    User
)

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    get_optional_current_user
)



# ==========================================
# CREATE DATABASE TABLES
# ==========================================

Base.metadata.create_all(
    bind=engine
)



# ==========================================
# CREATE FASTAPI APPLICATION
# ==========================================

app = FastAPI(
    title="AgroWise AI API",
    description=(
        "Machine Learning-Based Crop Recommendation "
        "and Farm Advisory API"
    ),
    version="1.0.0"
)



# ==========================================
# ENABLE CORS FOR REACT FRONTEND
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# ==========================================
# LOAD TRAINED MACHINE LEARNING MODEL
# ==========================================

model = joblib.load(
    "models/crop_recommendation_model.pkl"
)



# ==========================================
# REGISTER REQUEST MODEL
# ==========================================

class RegisterRequest(BaseModel):

    name: str = Field(
        ...,
        min_length=2,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        ...,
        min_length=6,
        max_length=100
    )



# ==========================================
# LOGIN REQUEST MODEL
# ==========================================

class LoginRequest(BaseModel):

    email: EmailStr

    password: str = Field(
        ...,
        min_length=1,
        max_length=100
    )



# ==========================================
# FORGOT PASSWORD REQUEST MODEL
# ==========================================

class ForgotPasswordRequest(BaseModel):

    email: EmailStr

    new_password: str = Field(
        ...,
        min_length=6,
        max_length=100
    )



# ==========================================
# UPDATE PROFILE NAME REQUEST MODEL
# ==========================================

class UpdateProfileRequest(BaseModel):

    name: str = Field(
        ...,
        min_length=2,
        max_length=100
    )



# ==========================================
# CHANGE PASSWORD REQUEST MODEL
# ==========================================

class ChangePasswordRequest(BaseModel):

    current_password: str = Field(
        ...,
        min_length=1,
        max_length=100
    )

    new_password: str = Field(
        ...,
        min_length=6,
        max_length=100
    )



# ==========================================
# CROP RECOMMENDATION REQUEST MODEL
# ==========================================

class CropRecommendationRequest(BaseModel):

    N: float = Field(
        ...,
        ge=0,
        le=200,
        description="Nitrogen value"
    )

    P: float = Field(
        ...,
        ge=0,
        le=200,
        description="Phosphorus value"
    )

    K: float = Field(
        ...,
        ge=0,
        le=200,
        description="Potassium value"
    )

    temperature: float = Field(
        ...,
        ge=-50,
        le=70,
        description="Temperature in Celsius"
    )

    humidity: float = Field(
        ...,
        ge=0,
        le=100,
        description="Humidity percentage"
    )

    ph: float = Field(
        ...,
        ge=0,
        le=14,
        description="Soil pH value"
    )

    rainfall: float = Field(
        ...,
        ge=0,
        le=5000,
        description="Rainfall in millimetres"
    )

    # ==========================================
    # ADDITIONAL VALIDATION
    # ==========================================

    @field_validator(
        "N",
        "P",
        "K",
        "temperature",
        "humidity",
        "ph",
        "rainfall"
    )
    @classmethod
    def check_finite_values(
        cls,
        value
    ):

        if pd.isna(value):

            raise ValueError(
                "Value cannot be empty or invalid."
            )

        return value



# ==========================================
# ROOT ENDPOINT
# ==========================================

@app.get("/")
def read_root():

    return {
        "message": "Welcome to AgroWise AI API",
        "status": "running"
    }



# ==========================================
# HEALTH CHECK ENDPOINT
# ==========================================

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "message": (
            "AgroWise AI backend "
            "is running successfully"
        )
    }



# ==========================================
# REGISTER ENDPOINT
# ==========================================

@app.post(
    "/register",
    status_code=status.HTTP_201_CREATED
)
def register_user(
    data: RegisterRequest,
    db: Session = Depends(get_db)
):

    try:

        existing_user = (
            db.query(User)
            .filter(
                User.email == data.email.lower()
            )
            .first()
        )

        if existing_user:

            raise HTTPException(
                status_code=400,
                detail=(
                    "An account with this email "
                    "already exists."
                )
            )

        new_user = User(

            name=data.name.strip(),

            email=data.email.lower(),

            password_hash=hash_password(
                data.password
            )
        )

        db.add(new_user)

        db.commit()

        db.refresh(new_user)

        access_token = create_access_token(
            new_user.id
        )

        return {

            "success": True,

            "message": (
                "Account created successfully."
            ),

            "access_token": access_token,

            "token_type": "bearer",

            "user": {

                "id": new_user.id,

                "name": new_user.name,

                "email": new_user.email
            }
        }

    except HTTPException:

        db.rollback()

        raise

    except Exception as error:

        db.rollback()

        print(
            "Registration error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to create account."
            )
        )



# ==========================================
# LOGIN ENDPOINT
# ==========================================

@app.post("/login")
def login_user(
    data: LoginRequest,
    db: Session = Depends(get_db)
):

    try:

        user = (
            db.query(User)
            .filter(
                User.email == data.email.lower()
            )
            .first()
        )

        if not user:

            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=(
                    "Invalid email or password."
                )
            )

        password_valid = verify_password(
            data.password,
            user.password_hash
        )

        if not password_valid:

            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=(
                    "Invalid email or password."
                )
            )

        access_token = create_access_token(
            user.id
        )

        return {

            "success": True,

            "message": (
                "Login successful."
            ),

            "access_token": access_token,

            "token_type": "bearer",

            "user": {

                "id": user.id,

                "name": user.name,

                "email": user.email
            }
        }

    except HTTPException:

        raise

    except Exception as error:

        print(
            "Login error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to login."
        )



# ==========================================
# FORGOT PASSWORD / RESET PASSWORD
#
# Uses registered email to reset password.
# ==========================================

@app.put("/forgot-password")
def forgot_password(
    data: ForgotPasswordRequest,
    db: Session = Depends(get_db)
):

    try:

        user = (
            db.query(User)
            .filter(
                User.email == data.email.lower()
            )
            .first()
        )

        if not user:

            raise HTTPException(
                status_code=404,
                detail=(
                    "No account was found with this email address."
                )
            )

        user.password_hash = hash_password(
            data.new_password
        )

        db.commit()

        return {

            "success": True,

            "message": (
                "Password reset successfully. "
                "You can now log in with your new password."
            )
        }

    except HTTPException:

        db.rollback()

        raise

    except Exception as error:

        db.rollback()

        print(
            "Forgot password error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to reset password."
            )
        )



# ==========================================
# GET CURRENT USER
# ==========================================

@app.get("/me")
def get_current_user_details(
    current_user: User = Depends(
        get_current_user
    )
):

    return {

        "id": current_user.id,

        "name": current_user.name,

        "email": current_user.email,

        "created_at": current_user.created_at
    }



# ==========================================
# UPDATE USER PROFILE NAME
#
# LOGIN REQUIRED
# ==========================================

@app.put("/me")
def update_user_profile(
    data: UpdateProfileRequest,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_user
    )
):

    try:

        current_user.name = (
            data.name.strip()
        )

        db.commit()

        db.refresh(
            current_user
        )

        return {

            "success": True,

            "message": (
                "Profile updated successfully."
            ),

            "user": {

                "id": current_user.id,

                "name": current_user.name,

                "email": current_user.email
            }
        }

    except Exception as error:

        db.rollback()

        print(
            "Profile update error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to update profile."
            )
        )



# ==========================================
# CHANGE PASSWORD
#
# LOGIN REQUIRED
# ==========================================

@app.put("/me/password")
def change_password(
    data: ChangePasswordRequest,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_user
    )
):

    try:

        password_valid = verify_password(
            data.current_password,
            current_user.password_hash
        )

        if not password_valid:

            raise HTTPException(
                status_code=400,
                detail=(
                    "Current password is incorrect."
                )
            )

        current_user.password_hash = (
            hash_password(
                data.new_password
            )
        )

        db.commit()

        return {

            "success": True,

            "message": (
                "Password changed successfully."
            )
        }

    except HTTPException:

        db.rollback()

        raise

    except Exception as error:

        db.rollback()

        print(
            "Password change error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to change password."
            )
        )



# ==========================================
# DELETE USER ACCOUNT
#
# LOGIN REQUIRED
# ==========================================

@app.delete("/me")
def delete_user_account(

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_user
    )
):

    try:

        db.delete(
            current_user
        )

        db.commit()

        return {

            "success": True,

            "message": (
                "Account deleted successfully."
            )
        }

    except Exception as error:

        db.rollback()

        print(
            "Account deletion error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to delete account."
            )
        )



# ==========================================
# CROP RECOMMENDATION ENDPOINT
#
# Guest users can use this endpoint.
#
# Guest recommendation:
# user_id = NULL
#
# Logged-in recommendation:
# user_id = Current User ID
# ==========================================

@app.post("/recommend")
def recommend_crop(

    data: CropRecommendationRequest,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_optional_current_user
    )
):

    try:

        input_data = pd.DataFrame(

            [[
                data.N,
                data.P,
                data.K,
                data.temperature,
                data.humidity,
                data.ph,
                data.rainfall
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

        prediction = model.predict(
            input_data
        )

        recommended_crop = str(
            prediction[0]
        )

        if not hasattr(
            model,
            "predict_proba"
        ):

            raise HTTPException(
                status_code=500,
                detail=(
                    "The trained machine learning "
                    "model does not support "
                    "probability predictions."
                )
            )

        probabilities = (
            model.predict_proba(
                input_data
            )[0]
        )

        classes = model.classes_

        crop_predictions = []

        for crop, probability in zip(
            classes,
            probabilities
        ):

            crop_predictions.append(

                {
                    "crop": str(crop),

                    "confidence": round(
                        float(probability) * 100,
                        2
                    )
                }
            )

        crop_predictions.sort(

            key=lambda item:
                item["confidence"],

            reverse=True
        )

        top_predictions = (
            crop_predictions[:3]
        )

        prediction_confidence = round(
            top_predictions[0]["confidence"],
            2
        )

        new_recommendation = (
            CropRecommendation(

                user_id=(
                    current_user.id
                    if current_user
                    else None
                ),

                nitrogen=data.N,

                phosphorus=data.P,

                potassium=data.K,

                temperature=data.temperature,

                humidity=data.humidity,

                ph=data.ph,

                rainfall=data.rainfall,

                recommended_crop=(
                    recommended_crop
                )
            )
        )

        db.add(
            new_recommendation
        )

        db.commit()

        db.refresh(
            new_recommendation
        )

        return {

            "success": True,

            "recommended_crop":
                recommended_crop,

            "confidence":
                prediction_confidence,

            "top_predictions":
                top_predictions,

            "recommendation_id":
                new_recommendation.id,

            "user_id":

                current_user.id
                if current_user
                else None,

            "message": (
                "Crop recommendation "
                "generated successfully."
            )
        }

    except HTTPException:

        db.rollback()

        raise

    except Exception as error:

        db.rollback()

        print(
            "Recommendation error:",
            error
        )

        raise HTTPException(

            status_code=500,

            detail=(
                "Unable to generate "
                "crop recommendation."
            )
        )



# ==========================================
# RECOMMENDATION HISTORY
#
# LOGIN REQUIRED
#
# Each user only sees their own records.
# ==========================================

@app.get("/recommendations")
def get_recommendations(

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_user
    )
):

    try:

        recommendations = (

            db.query(
                CropRecommendation
            )

            .filter(
                CropRecommendation.user_id
                == current_user.id
            )

            .order_by(
                CropRecommendation
                .id
                .desc()
            )

            .all()
        )

        return [

            {

                "id":
                    recommendation.id,

                "nitrogen":
                    recommendation.nitrogen,

                "phosphorus":
                    recommendation.phosphorus,

                "potassium":
                    recommendation.potassium,

                "temperature":
                    recommendation.temperature,

                "humidity":
                    recommendation.humidity,

                "ph":
                    recommendation.ph,

                "rainfall":
                    recommendation.rainfall,

                "recommended_crop":
                    recommendation.recommended_crop,

                "created_at":
                    recommendation.created_at
            }

            for recommendation
            in recommendations
        ]

    except HTTPException:

        raise

    except Exception as error:

        print(
            "History loading error:",
            error
        )

        raise HTTPException(

            status_code=500,

            detail=(
                "Unable to load "
                "recommendation history."
            )
        )



# ==========================================
# USER DASHBOARD STATISTICS
#
# LOGIN REQUIRED
# ==========================================

@app.get("/dashboard/stats")
def get_dashboard_stats(

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_user
    )
):

    try:

        recommendations = (

            db.query(
                CropRecommendation
            )

            .filter(
                CropRecommendation.user_id
                == current_user.id
            )

            .order_by(
                CropRecommendation.id.desc()
            )

            .all()
        )

        if not recommendations:

            return {

                "success": True,

                "total_recommendations": 0,

                "most_recommended_crop": None,

                "most_recommended_crop_count": 0,

                "average_temperature": None,

                "average_humidity": None,

                "average_ph": None,

                "latest_recommendation": None,

                "crop_distribution": [],

                "recent_recommendations": []
            }

        total_recommendations = len(
            recommendations
        )

        crop_counts = {}

        for recommendation in recommendations:

            crop = (
                recommendation.recommended_crop
            )

            crop_counts[crop] = (
                crop_counts.get(crop, 0) + 1
            )

        most_recommended_crop = max(
            crop_counts,
            key=crop_counts.get
        )

        most_recommended_crop_count = (
            crop_counts[
                most_recommended_crop
            ]
        )

        average_temperature = round(

            sum(
                r.temperature
                for r in recommendations
            ) / total_recommendations,

            2
        )

        average_humidity = round(

            sum(
                r.humidity
                for r in recommendations
            ) / total_recommendations,

            2
        )

        average_ph = round(

            sum(
                r.ph
                for r in recommendations
            ) / total_recommendations,

            2
        )

        crop_distribution = []

        for crop, count in sorted(

            crop_counts.items(),

            key=lambda item:
                item[1],

            reverse=True
        ):

            percentage = round(

                (
                    count
                    / total_recommendations
                )
                * 100,

                2
            )

            crop_distribution.append(

                {
                    "crop": crop,

                    "count": count,

                    "percentage": percentage
                }
            )

        latest = recommendations[0]

        latest_recommendation = {

            "id":
                latest.id,

            "recommended_crop":
                latest.recommended_crop,

            "temperature":
                latest.temperature,

            "humidity":
                latest.humidity,

            "ph":
                latest.ph,

            "rainfall":
                latest.rainfall,

            "created_at":
                latest.created_at
        }

        recent_recommendations = []

        for recommendation in recommendations[:5]:

            recent_recommendations.append(

                {

                    "id":
                        recommendation.id,

                    "recommended_crop":
                        recommendation.recommended_crop,

                    "temperature":
                        recommendation.temperature,

                    "humidity":
                        recommendation.humidity,

                    "ph":
                        recommendation.ph,

                    "rainfall":
                        recommendation.rainfall,

                    "created_at":
                        recommendation.created_at
                }
            )

        return {

            "success": True,

            "total_recommendations":
                total_recommendations,

            "most_recommended_crop":
                most_recommended_crop,

            "most_recommended_crop_count":
                most_recommended_crop_count,

            "average_temperature":
                average_temperature,

            "average_humidity":
                average_humidity,

            "average_ph":
                average_ph,

            "latest_recommendation":
                latest_recommendation,

            "crop_distribution":
                crop_distribution,

            "recent_recommendations":
                recent_recommendations
        }

    except Exception as error:

        print(
            "Dashboard statistics error:",
            error
        )

        raise HTTPException(

            status_code=500,

            detail=(
                "Unable to load "
                "dashboard statistics."
            )
        )