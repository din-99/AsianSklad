from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db
from ..dependencies import get_current_user
from typing import List

router = APIRouter(prefix="/orders", tags=["orders"])

@router.post("", response_model=schemas.OrderOut)
def create_order(order_data: schemas.OrderCreate, current_user: models.User = Depends(get_current_user),
                 db: Session = Depends(get_db)):
    cart_items = db.query(models.CartItem).filter(models.CartItem.user_id == current_user.id).all()
    if not cart_items:
        raise HTTPException(status_code=400, detail="Корзина пуста")
    total = sum(item.product.price * item.quantity for item in cart_items)
    order = models.Order(user_id=current_user.id, status="pending", total=total, address=order_data.address)
    db.add(order)
    db.flush()
    for cart_item in cart_items:
        db.add(models.OrderItem(order_id=order.id, product_id=cart_item.product_id,
                                quantity=cart_item.quantity, price=cart_item.product.price))
    db.query(models.CartItem).filter(models.CartItem.user_id == current_user.id).delete()
    db.commit()
    db.refresh(order)
    return {
        "id": order.id,
        "status": order.status,
        "total": float(order.total),
        "address": order.address,
        "created_at": order.created_at,
        "items": [{"product_id": oi.product_id, "product_name": oi.product.name if oi.product else None,
                   "quantity": oi.quantity, "price": float(oi.price)} for oi in order.order_items]
    }

@router.get("/my", response_model=List[schemas.OrderOut])
def get_my_orders(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    orders = db.query(models.Order).filter(models.Order.user_id == current_user.id).order_by(models.Order.created_at.desc()).all()
    result = []
    for order in orders:
        result.append({
            "id": order.id,
            "status": order.status,
            "total": float(order.total),
            "address": order.address,
            "created_at": order.created_at,
            "items": [{"product_id": oi.product_id, "product_name": oi.product.name if oi.product else None,
                       "quantity": oi.quantity, "price": float(oi.price)} for oi in order.order_items]
        })
    return result