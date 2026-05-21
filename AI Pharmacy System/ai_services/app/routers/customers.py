from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.databases import get_db, CustomerHistory
from app.models import RefillAlert
from datetime import datetime, timedelta
from typing import List

router = APIRouter(prefix="/customers", tags=["customers"])


@router.get("/refill-alerts", response_model=List[RefillAlert])
def get_refill_alerts(db: Session = Depends(get_db)):
    histories = db.query(CustomerHistory).all()
    alerts = []
    today = datetime.utcnow()
    for h in histories:
        expected_end = h.purchase_date + timedelta(days=h.days_supply)
        days_remaining = (expected_end - today).days
        if days_remaining <= 5:
            alerts.append(RefillAlert(
                customer_name=h.customer_name,
                medicine_name=h.medicine_name,
                days_remaining=max(days_remaining, 0),
                last_purchase_date=h.purchase_date.strftime("%Y-%m-%d")
            ))
    return alerts


@router.get("/{customer_name}/history")
def get_history(customer_name: str, db: Session = Depends(get_db)):
    return db.query(CustomerHistory).filter(
        CustomerHistory.customer_name.ilike(f"%{customer_name}%")
    ).all()