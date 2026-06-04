from contextlib import asynccontextmanager
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import Column, Integer, String, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# ---------- DB ----------
SQLALCHEMY_DATABASE_URL = "sqlite:///./portfolio.db"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Photo(Base):
    __tablename__ = "photos"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String, index=True, nullable=False)  # portrait / landscape / travel
    url = Column(String, nullable=False)
    title = Column(String, nullable=False)
    location = Column(String, nullable=False)
    camera_gear = Column(String, nullable=False)


# ---------- Schemas ----------
class PhotoBase(BaseModel):
    category: str = Field(..., pattern="^(portrait|landscape|travel)$")
    url: str
    title: str
    location: str
    camera_gear: str


class PhotoCreate(PhotoBase):
    pass


class PhotoOut(PhotoBase):
    id: int

    class Config:
        from_attributes = True


# ---------- Seed ----------
INITIAL_PHOTOS = [
    # Portrait
    {
        "category": "portrait",
        "url": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1000&q=85",
        "title": "Solitude",
        "location": "New York · 2024",
        "camera_gear": "Sony a7R V · 85mm f/1.4 GM",
    },
    {
        "category": "portrait",
        "url": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1000&q=85",
        "title": "The Gaze",
        "location": "Berlin · 2023",
        "camera_gear": "Sony a7R V · 85mm f/1.4 GM",
    },
    {
        "category": "portrait",
        "url": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=1000&q=85",
        "title": "Reverie",
        "location": "Paris · 2024",
        "camera_gear": "Sony a7R V · 24-70mm f/2.8 GM II",
    },
    {
        "category": "portrait",
        "url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&q=85",
        "title": "Still Life",
        "location": "Tokyo · 2023",
        "camera_gear": "Sony a7R V · 85mm f/1.4 GM",
    },
    {
        "category": "portrait",
        "url": "https://images.unsplash.com/photo-1492288991661-058aa541ff43?w=1000&q=85",
        "title": "Quiet Hours",
        "location": "London · 2024",
        "camera_gear": "Sony a7R V · 24-70mm f/2.8 GM II",
    },
    {
        "category": "portrait",
        "url": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=1000&q=85",
        "title": "Inheritance",
        "location": "Milan · 2023",
        "camera_gear": "Sony a7R V · 85mm f/1.4 GM",
    },
    # Landscape
    {
        "category": "landscape",
        "url": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=2000&q=85",
        "title": "Northern Reach",
        "location": "Iceland · 2024",
        "camera_gear": "Sony a7R V · 16-35mm f/2.8 GM II",
    },
    {
        "category": "landscape",
        "url": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&q=85",
        "title": "After the Storm",
        "location": "Patagonia · 2023",
        "camera_gear": "Sony a7R V · 24-70mm f/2.8 GM II",
    },
    {
        "category": "landscape",
        "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000&q=85",
        "title": "Last Light",
        "location": "Dolomites · 2024",
        "camera_gear": "Sony a7R V · 70-200mm f/2.8 GM II",
    },
    {
        "category": "landscape",
        "url": "https://images.unsplash.com/photo-1418065460487-3956c3050a0a?w=2000&q=85",
        "title": "The Cathedral",
        "location": "Oregon · 2023",
        "camera_gear": "Sony a7R V · 16-35mm f/2.8 GM II",
    },
    # Travel
    {
        "category": "travel",
        "url": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1400&q=85",
        "title": "Paris",
        "location": "06:42 AM",
        "camera_gear": "Sony a7R V · 24-70mm f/2.8 GM II",
    },
    {
        "category": "travel",
        "url": "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1400&q=85",
        "title": "Venice",
        "location": "Off-season",
        "camera_gear": "Sony a7R V · 35mm f/1.4 GM",
    },
    {
        "category": "travel",
        "url": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1400&q=85",
        "title": "Santorini",
        "location": "Cyclades",
        "camera_gear": "Sony a7R V · 24-70mm f/2.8 GM II",
    },
    {
        "category": "travel",
        "url": "https://images.unsplash.com/photo-1538970272646-f61fabb3a8a2?w=1400&q=85",
        "title": "Tokyo",
        "location": "After Rain",
        "camera_gear": "Sony a7R V · 35mm f/1.4 GM",
    },
    {
        "category": "travel",
        "url": "https://images.unsplash.com/photo-1543872084-c7bd3822856f?w=1400&q=85",
        "title": "Ubud",
        "location": "Highlands",
        "camera_gear": "Sony a7R V · 24-70mm f/2.8 GM II",
    },
    {
        "category": "travel",
        "url": "https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=1400&q=85",
        "title": "Kyoto",
        "location": "Spring",
        "camera_gear": "Sony a7R V · 85mm f/1.4 GM",
    },
]


def seed_if_empty() -> None:
    db = SessionLocal()
    try:
        if db.query(Photo).count() == 0:
            db.add_all([Photo(**p) for p in INITIAL_PHOTOS])
            db.commit()
    finally:
        db.close()


# ---------- Lifespan ----------
@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    seed_if_empty()
    yield


# ---------- App ----------
app = FastAPI(title="Photography Portfolio API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Routes ----------
@app.get("/api/photos")
def list_photos(category: Optional[str] = None):
    db = SessionLocal()
    try:
        q = db.query(Photo)
        if category:
            q = q.filter(Photo.category == category)
        rows = q.order_by(Photo.id.asc()).all()

        grouped = {"portrait": [], "landscape": [], "travel": []}
        for r in rows:
            item = PhotoOut.model_validate(r).model_dump()
            grouped.setdefault(r.category, []).append(item)
        return {"grouped": grouped, "all": [PhotoOut.model_validate(r).model_dump() for r in rows]}
    finally:
        db.close()


@app.post("/api/photos", response_model=PhotoOut, status_code=201)
def create_photo(payload: PhotoCreate):
    db = SessionLocal()
    try:
        photo = Photo(**payload.model_dump())
        db.add(photo)
        db.commit()
        db.refresh(photo)
        return photo
    finally:
        db.close()


@app.get("/")
def root():
    return {"ok": True, "service": "portfolio-api"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)