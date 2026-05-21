from langchain.tools import tool
import httpx
from typing import Optional

BASE_URL = "http://localhost:8000"

@tool
async def check_medicine_stock(medicine_name: str) -> str:
    """Check stock level and prescription requirement for a medicine."""
    async with httpx.AsyncClient() as client:
        r = await client.get(f"{BASE_URL}/medicines/{medicine_name}", timeout=10)
    if r.status_code == 404:
        return f"Medicine '{medicine_name}' not found. Try listing all medicines first."
    data = r.json()
    rx = "YES - prescription required" if data.get("prescription_required") else "No prescription needed"
    return (
        f"Medicine: {data['name']}\n"
        f"Stock: {data.get('stock', '?')} units available\n"
        f"Price: Rs.{data['price']}\n"
        f"Prescription: {rx}"
    )

@tool
async def place_order(
    customer_name: str,
    medicine_name: str,
    quantity: int,
    dosage: Optional[str] = "",
    prescription_verified: Optional[bool] = False,
    notes: Optional[str] = ""
) -> str:
    """Place a confirmed medicine order after all checks pass."""
    async with httpx.AsyncClient() as client:
        r = await client.post(f"{BASE_URL}/orders/", json={
            "customer_name": customer_name,
            "medicine_name": medicine_name,
            "quantity": quantity,
            "dosage": dosage,
            "prescription_verified": prescription_verified,
            "notes": notes
        }, timeout=10)
    data = r.json()
    if "id" in data:
        return (
            f"Order placed successfully!\n"
            f"Order ID: #{data['id']}\n"
            f"Medicine: {medicine_name} x{quantity}\n"
            f"Status: {data.get('status', 'PENDING')}"
        )
    return f"Failed to place order: {data}"

@tool
async def get_customer_refill_alerts(customer_name: str) -> str:
    """Check if the customer has medicines running low."""
    async with httpx.AsyncClient() as client:
        r = await client.get(f"{BASE_URL}/customers/refill-alerts", timeout=10)
    alerts = r.json()
    customer_alerts = [
        a for a in alerts
        if customer_name.lower() in str(a.get("customer_name", a.get("customerName", ""))).lower()
    ]
    if not customer_alerts:
        return f"No upcoming refill alerts for {customer_name}."
    msg = f"Refill alerts for {customer_name}:\n"
    for a in customer_alerts:
        med = a.get("medicine_name", a.get("medicineName", "?"))
        days = a.get("days_remaining", a.get("daysRemaining", "?"))
        date = a.get("last_purchase_date", a.get("lastPurchaseDate", "?"))
        msg += f"- {med}: {days} days remaining (last bought {date})\n"
    return msg

@tool
async def list_all_medicines(dummy: str = "") -> str:
    """List all available medicines with stock levels."""
    async with httpx.AsyncClient() as client:
        r = await client.get(f"{BASE_URL}/medicines/", timeout=10)
    if r.status_code != 200:
        return f"Backend error: {r.status_code} - {r.text}"
    meds = r.json()
    if not meds:
        return "No medicines found in inventory."
    lines = []
    for m in meds:
        rx = "Rx" if m.get("prescription_required") else "OTC"
        lines.append(f"- {m['name']} | Stock: {m.get('stock', '?')} | Rs.{m['price']} | {rx}")
    return "\n".join(lines)

def get_all_tools():
    return [check_medicine_stock, place_order, get_customer_refill_alerts, list_all_medicines]
