# AsianSklad

Веб-приложение для управления складом, каталогом товаров, корзиной и заказами.

## Стек
- Backend: Python, FastAPI, SQLAlchemy, SQLite/PostgreSQL, JWT-авторизация
- Frontend: React, React Router
- API-документация: Swagger (`/docs`)

## Структура
- `backend/` — серверная часть (FastAPI)
- `frontend/` — клиентская часть (React)

## Запуск backend
```powershell
cd backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python seed.py
uvicorn app.main:app --reload

