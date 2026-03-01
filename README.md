# Life Care Hospital Web App (Python Backend)

This project now includes a Python backend using Flask + SQLite.

## Features
- REST API for doctors, medicines, and diet plans
- Appointment booking saved in SQLite
- Emergency referral submission saved in SQLite
- Frontend served directly from Flask

## Setup
1. Create and activate a virtual environment (recommended)
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the app:

```bash
python app.py
```

4. Open in browser:
- http://127.0.0.1:5000

## API Endpoints
- `GET /api/health`
- `GET /api/doctors`
- `GET /api/medicines`
- `GET /api/diets`
- `POST /api/appointments`
- `GET /api/appointments`
- `POST /api/referrals`
- `GET /api/referrals`

## Notes
- SQLite file is created as `hospital.db` in project root.
- If backend is down, frontend falls back to built-in sample data for read-only sections.
