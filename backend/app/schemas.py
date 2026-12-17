from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class UserCreate(BaseModel):
    email: str
    password: str
    full_name: str

class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: str
    created_at: datetime
    class Config: from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class CategoryOut(BaseModel):
    id: int
    name: str
    slug: str
    class Config: from_attributes = True

class ProductOut(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float
    stock: int
    image_url: Optional[str] = None
    category: Optional[CategoryOut] = None
    created_at: datetime
    class Config: from_attributes = True

class ProductCreate(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    stock: int = 0
    image_url: Optional[str] = None
    category_id: Optional[int] = None

class CartItemCreate(BaseModel):
    product_id: int
    quantity: int = 1

class CartItemOut(BaseModel):
    id: int
    product: ProductOut
    quantity: int
    class Config: from_attributes = True

class CartOut(BaseModel):
    items: List[CartItemOut]
    total: float

class OrderCreate(BaseModel):
    address: str

class OrderItemOut(BaseModel):
    product_id: int
    product_name: Optional[str] = None
    quantity: int
    price: float
    class Config: from_attributes = True

class OrderOut(BaseModel):
    id: int
    status: str
    total: float
    address: str
    created_at: datetime
    items: List[OrderItemOut] = []
    class Config: from_attributes = True