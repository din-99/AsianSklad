from app.database import SessionLocal, engine, Base
from app.models import User, Category, Product
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
db = SessionLocal()
Base.metadata.create_all(bind=engine)

if not db.query(User).filter(User.email == "test@test.com").first():
    db.add(User(email="test@test.com", password_hash=pwd_context.hash("123456"),
                full_name="Тестовый Пользователь", role="customer"))
    print("Добавлен тестовый пользователь: test@test.com / 123456")

categories = [
    {"name": "Смартфоны", "slug": "smartphones"},
    {"name": "Ноутбуки", "slug": "laptops"},
    {"name": "Наушники", "slug": "headphones"},
    {"name": "Аксессуары", "slug": "accessories"},
]
for cat in categories:
    if not db.query(Category).filter(Category.slug == cat["slug"]).first():
        db.add(Category(**cat))
db.commit()

cat_ids = {c.slug: c.id for c in db.query(Category).all()}

products = [
    {"name": "Xiaomi 13T", "description": "8/256 ГБ", "price": 42990, "stock": 15, "image_url": "https://via.placeholder.com/300x200?text=Xiaomi+13T", "category_id": cat_ids["smartphones"]},
    {"name": "ASUS Vivobook", "description": "Intel i5", "price": 68990, "stock": 8, "image_url": "https://via.placeholder.com/300x200?text=ASUS+Vivobook", "category_id": cat_ids["laptops"]},
    {"name": "Anker Soundcore Q45", "description": "Bluetooth", "price": 12990, "stock": 25, "image_url": "https://via.placeholder.com/300x200?text=Anker+Q45", "category_id": cat_ids["headphones"]},
    {"name": "Xiaomi Smart Speaker", "description": "Wi-Fi", "price": 4990, "stock": 40, "image_url": "https://via.placeholder.com/300x200?text=Speaker", "category_id": cat_ids["accessories"]},
    {"name": "iPhone 15 Pro", "description": "128 ГБ", "price": 119990, "stock": 5, "image_url": "https://via.placeholder.com/300x200?text=iPhone+15", "category_id": cat_ids["smartphones"]},
    {"name": "Samsung S24", "description": "256 ГБ", "price": 89990, "stock": 10, "image_url": "https://via.placeholder.com/300x200?text=Samsung+S24", "category_id": cat_ids["smartphones"]},
]
for p in products:
    if not db.query(Product).filter(Product.name == p["name"]).first():
        db.add(Product(**p))
        print(f"Добавлен товар: {p['name']}")
db.commit()
db.close()
print("Готово!")