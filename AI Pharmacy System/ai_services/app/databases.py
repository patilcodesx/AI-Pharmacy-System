from sqlalchemy import create_engine, Column, Integer, String, Float, Boolean, DateTime, Text
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime, timedelta

DATABASE_URL = "sqlite:///./pharmacy.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Medicine(Base):
    __tablename__ = "medicines"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    generic_name = Column(String)
    category = Column(String)
    stock = Column(Integer)
    unit = Column(String)
    price = Column(Float)
    prescription_required = Column(Boolean, default=False)

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key = True, index=True)
    name = Column(String)
    phone = Column(String, unique=True)
    email = Column(String)

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer)
    customer_name = Column(String)
    medicine_name = Column(String)
    quantity = Column(Integer)
    dosage = Column(String)
    status = Column(String, default="pending")
    prescription_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    notes = Column(Text)

class CustomerHistory(Base):
    __tablename__ = "customer_history"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer)
    customer_name = Column(String)
    medicine_name = Column(String)
    quantity = Column(Integer)
    purchase_date = Column(DateTime)
    dosage_frequency = Column(String)
    days_supply = Column(Integer)

def seed_database():
    db = SessionLocal()
    if db.query(Medicine).count() == 0:
        medicines = [
            Medicine(name="Paracetamol 500mg", generic_name="Acetaminophen", category="Analgesic", stock=500, unit="tablet", price=2.5, prescription_required=False),
            Medicine(name="Amoxicillin 500mg", generic_name="Amoxicillin", category="Antibiotic", stock=200, unit="capsule", price=15.0, prescription_required=True),
            Medicine(name="Metformin 500mg", generic_name="Metformin HCl", category="Antidiabetic", stock=300, unit="tablet", price=8.0, prescription_required=True),
            Medicine(name="Atorvastatin 10mg", generic_name="Atorvastatin", category="Statin", stock=150, unit="tablet", price=12.0, prescription_required=True),
            Medicine(name="Omeprazole 20mg", generic_name="Omeprazole", category="PPI", stock=250, unit="capsule", price=6.0, prescription_required=False),
            Medicine(name="Cetirizine 10mg", generic_name="Cetirizine HCl", category="Antihistamine", stock=400, unit="tablet", price=3.5, prescription_required=False),
            Medicine(name="Amlodipine 5mg", generic_name="Amlodipine", category="Antihypertensive", stock=180, unit="tablet", price=9.0, prescription_required=True),
            Medicine(name="Azithromycin 500mg", generic_name="Azithromycin", category="Antibiotic", stock=100, unit="tablet", price=25.0, prescription_required=True),
            Medicine(name="Ibuprofen 400mg", generic_name="Ibuprofen", category="NSAID", stock=350, unit="tablet", price=4.0, prescription_required=False),
            Medicine(name="Pantoprazole 40mg", generic_name="Pantoprazole", category="PPI", stock=120, unit="tablet", price=10.0, prescription_required=False),
        ]
        db.add_all(medicines)

    if db.query(Customer).count() == 0:
        customers = [
            Customer(name="Rahul Sharma", phone="9876543210", email="rahul@example.com"),
            Customer(name="Priya Patel", phone="9123456789", email="priya@example.com"),
            Customer(name="Amit Verma", phone="9988776655", email="amit@example.com"),
        ]
        db.add_all(customers)
        db.flush()

    if db.query(CustomerHistory).count() == 0:
        from datetime import timedelta
        today = datetime.utcnow()
        histories = [
            CustomerHistory(customer_id=1, customer_name="Rahul Sharma", medicine_name="Metformin 500mg", quantity=60, purchase_date=today - timedelta(days=25), dosage_frequency="twice daily", days_supply=30),
            CustomerHistory(customer_id=1, customer_name="Rahul Sharma", medicine_name="Atorvastatin 10mg", quantity=30, purchase_date=today - timedelta(days=28), dosage_frequency="once daily", days_supply=30),
            CustomerHistory(customer_id=2, customer_name="Priya Patel", medicine_name="Cetirizine 10mg", quantity=30, purchase_date=today - timedelta(days=20), dosage_frequency="once daily", days_supply=30),
            CustomerHistory(customer_id=3, customer_name="Amit Verma", medicine_name="Amlodipine 5mg", quantity=30, purchase_date=today - timedelta(days=27), dosage_frequency="once daily", days_supply=30),
            CustomerHistory(customer_id=3, customer_name="Amit Verma", medicine_name="Omeprazole 20mg", quantity=30, purchase_date=today - timedelta(days=15), dosage_frequency="once daily", days_supply=30),
        ]
        db.add_all(histories)
        
    db.commit()
    db.close()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()