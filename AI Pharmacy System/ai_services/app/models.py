from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class MedicineOut(BaseModel):
    id: int
    name: str
    generic_name: str
    category: str
    stock: int
    unit: str
    price: float
    prescription_required: bool

    class Config:
        from_attributes = True

class OrderCreate(BaseModel):
    customer_name: str
    medicine_name: str
    quantity: int
    dosage: Optional[str] = ""
    prescription_verified: Optional[bool] = False
    notes: Optional[str] = ""

class OrderOut(BaseModel):
    id: int
    customer_name: str
    medicine_name: str
    quantity: int
    dosage: Optional[str]
    status: str
    prescription_verified: bool
    created_at: datetime
    notes: Optional[str]

    class Config:
        from_attributes = True

class ChatMessage(BaseModel):
    message: str
    customer_name: Optional[str] = "Guest"
    voice: Optional[bool] = False

class RefillAlert(BaseModel):
    customer_name: str
    medicine_name: str
    days_remaining: int
    last_purchase_date: str