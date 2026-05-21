from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.databases import get_db, Medicine
from app.models import MedicineOut
from typing import List

router = APIRouter(prefix="/medicines", tags=["medicines"])

@router.get("/", response_model=List[MedicineOut])
def get_all_medicines(db: Session = Depends(get_db)):
    return db.query(Medicine).all()

@router.get("/{name}", response_model=MedicineOut)
def get_medicine(name: str, db: Session = Depends(get_db)):
    med = db.query(Medicine).filter(Medicine.name.ilike(f"%{name}")).first()
    if not med:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail=f"Medicine '{name}' not found")
    return med

@router.patch("/{name}/stock")
def update_stock(name: str, quantity: int, db: Session = Depends(get_db)):
    med = db.query(Medicine).filter(Medicine.name.ilike(f"%{name}%")).first()
    if not med:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Medicine not found")
    med.stock = max(0, med.stock - quantity)
    db.commit()
    return {"medicine": med.name, "new_stock": med.stock}