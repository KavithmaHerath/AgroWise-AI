from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
    ForeignKey
)

from sqlalchemy.orm import relationship

from sqlalchemy.sql import func

from database import Base


# ==========================================
# USER DATABASE MODEL
# ==========================================

class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(150),
        unique=True,
        index=True,
        nullable=False
    )

    password_hash = Column(
        String(255),
        nullable=False
    )

    created_at = Column(
        DateTime,
        server_default=func.now()
    )

    # ==========================================
    # USER RECOMMENDATIONS RELATIONSHIP
    # ==========================================

    recommendations = relationship(
        "CropRecommendation",
        back_populates="user"
    )


# ==========================================
# CROP RECOMMENDATION DATABASE MODEL
# ==========================================

class CropRecommendation(Base):

    __tablename__ = "crop_recommendations"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    # ==========================================
    # OPTIONAL USER ID
    #
    # NULL = Guest Recommendation
    # Number = Logged-in User Recommendation
    # ==========================================

    user_id = Column(
        Integer,
        ForeignKey(
            "users.id",
            ondelete="SET NULL"
        ),
        nullable=True,
        index=True
    )

    nitrogen = Column(
        Float,
        nullable=False
    )

    phosphorus = Column(
        Float,
        nullable=False
    )

    potassium = Column(
        Float,
        nullable=False
    )

    temperature = Column(
        Float,
        nullable=False
    )

    humidity = Column(
        Float,
        nullable=False
    )

    ph = Column(
        Float,
        nullable=False
    )

    rainfall = Column(
        Float,
        nullable=False
    )

    recommended_crop = Column(
        String(100),
        nullable=False
    )

    created_at = Column(
        DateTime,
        server_default=func.now()
    )

    # ==========================================
    # USER RELATIONSHIP
    # ==========================================

    user = relationship(
        "User",
        back_populates="recommendations"
    )