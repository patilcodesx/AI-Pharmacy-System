from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.databases import get_db, Order
from app.models import OrderCreate, OrderOut
from typing import List
import httpx
import os

router = APIRouter(prefix="/orders", tags=["orders"])


@router.get("/", response_model=List[OrderOut])
def get_orders(db: Session = Depends(get_db)):
    return db.query(Order).order_by(Order.created_at.desc()).all()


@router.post("/", response_model=OrderOut)
async def create_order(order: OrderCreate, db: Session = Depends(get_db)):
    db_order = Order(**order.model_dump())
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    webhook_url = os.getenv("WEBHOOK_URL", "")
    if webhook_url:
        try:
            async with httpx.AsyncClient() as client:
                await client.post(webhook_url, json={
                    "event": "new_order",
                    "order_id": db_order.id,
                    "customer": db_order.customer_name,
                    "medicine": db_order.medicine_name,
                    "quantity": db_order.quantity,
                    "status": db_order.status
                }, timeout=5)
        except Exception:
            pass
    return db_order


@router.patch("/{order_id}/status")
def update_status(order_id: int, status: str, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = status
    db.commit()
    return {"order_id": order_id, "status": status}