from __future__ import annotations

import sqlite3
from functools import wraps
from pathlib import Path
from typing import Any

from flask import Flask, jsonify, request, send_from_directory, session


BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "hospital.db"

app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")
app.config["SECRET_KEY"] = "lifecare-dev-secret-key"

ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin123"


SEED_DOCTORS = [
    {
        "name": "Dr. Asha Menon",
        "specialty": "Cardiology",
        "timing": "10:00 AM - 1:00 PM",
        "available": 1,
    },
    {
        "name": "Dr. Rakesh Sharma",
        "specialty": "General Medicine",
        "timing": "9:00 AM - 12:00 PM",
        "available": 1,
    },
    {
        "name": "Dr. Neha Reddy",
        "specialty": "Orthopedics",
        "timing": "2:00 PM - 6:00 PM",
        "available": 1,
    },
    {
        "name": "Dr. Imran Khan",
        "specialty": "Pediatrics",
        "timing": "11:00 AM - 3:00 PM",
        "available": 1,
    },
]

SEED_MEDICINES = [
    {"name": "Paracetamol 500mg", "use_note": "For fever and mild pain relief."},
    {"name": "ORS Sachet", "use_note": "Hydration support in loose motions or dehydration."},
    {"name": "Pantoprazole", "use_note": "Acidity and gastric irritation control."},
    {"name": "Cetirizine", "use_note": "Allergy symptom relief under doctor advice."},
]

SEED_DIETS = {
    "Diabetes": [
        "High-fiber foods: oats, brown rice, green vegetables.",
        "Avoid refined sugar, sweet drinks, and deep-fried snacks.",
        "Eat small meals every 3 to 4 hours.",
    ],
    "Hypertension": [
        "Low-salt diet with fruits, salads, and potassium-rich foods.",
        "Avoid processed food, pickles, and excess caffeine.",
        "Use steamed and grilled options over fried meals.",
    ],
    "Heart Disease": [
        "Use whole grains, nuts, and olive oil in moderation.",
        "Avoid trans-fat and excess red meat.",
        "Keep daily sodium intake controlled.",
    ],
    "Kidney Disease": [
        "Follow doctor-prescribed fluid limits.",
        "Reduce potassium/phosphorus-heavy foods based on reports.",
        "Choose boiled and low-salt meals.",
    ],
}


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_conn() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS doctors (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                specialty TEXT NOT NULL,
                timing TEXT NOT NULL,
                available INTEGER NOT NULL DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS medicines (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                use_note TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS diet_plans (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                disease TEXT NOT NULL,
                guidance TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS appointments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                patient_name TEXT NOT NULL,
                age INTEGER NOT NULL,
                doctor_name TEXT NOT NULL,
                appointment_date TEXT NOT NULL,
                symptoms TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS referrals (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                patient_name TEXT NOT NULL,
                contact TEXT NOT NULL,
                reason TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            """
        )

        doctor_count = conn.execute("SELECT COUNT(*) AS c FROM doctors").fetchone()["c"]
        if doctor_count == 0:
            conn.executemany(
                "INSERT INTO doctors (name, specialty, timing, available) VALUES (:name, :specialty, :timing, :available)",
                SEED_DOCTORS,
            )

        medicine_count = conn.execute("SELECT COUNT(*) AS c FROM medicines").fetchone()["c"]
        if medicine_count == 0:
            conn.executemany(
                "INSERT INTO medicines (name, use_note) VALUES (:name, :use_note)",
                SEED_MEDICINES,
            )

        diet_count = conn.execute("SELECT COUNT(*) AS c FROM diet_plans").fetchone()["c"]
        if diet_count == 0:
            for disease, lines in SEED_DIETS.items():
                conn.executemany(
                    "INSERT INTO diet_plans (disease, guidance) VALUES (?, ?)",
                    [(disease, line) for line in lines],
                )


def rows_to_dict_list(rows: list[sqlite3.Row]) -> list[dict[str, Any]]:
    return [dict(row) for row in rows]


def admin_required(handler):
    @wraps(handler)
    def wrapper(*args, **kwargs):
        if not session.get("is_admin"):
            return jsonify({"error": "Admin authentication required."}), 401
        return handler(*args, **kwargs)

    return wrapper


@app.get("/")
def index() -> Any:
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/api/health")
def health() -> Any:
    return jsonify({"status": "ok"})


@app.get("/api/doctors")
def get_doctors() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT name, specialty, timing, available FROM doctors ORDER BY id"
        ).fetchall()
    return jsonify(rows_to_dict_list(rows))


@app.get("/api/medicines")
def get_medicines() -> Any:
    with get_conn() as conn:
        rows = conn.execute("SELECT name, use_note FROM medicines ORDER BY id").fetchall()
    medicines = [{"name": row["name"], "use": row["use_note"]} for row in rows]
    return jsonify(medicines)


@app.get("/api/diets")
def get_diets() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT disease, guidance FROM diet_plans ORDER BY disease, id"
        ).fetchall()
    response: dict[str, list[str]] = {}
    for row in rows:
        response.setdefault(row["disease"], []).append(row["guidance"])
    return jsonify(response)


@app.post("/api/appointments")
def create_appointment() -> Any:
    payload = request.get_json(silent=True) or {}
    patient_name = str(payload.get("patientName", "")).strip()
    age = payload.get("age")
    doctor_name = str(payload.get("doctor", "")).strip()
    appointment_date = str(payload.get("date", "")).strip()
    symptoms = str(payload.get("symptoms", "")).strip()

    if not patient_name or not doctor_name or not appointment_date or not symptoms:
        return jsonify({"error": "Missing required fields."}), 400

    try:
        age_int = int(age)
    except (TypeError, ValueError):
        return jsonify({"error": "Age must be a valid number."}), 400

    if age_int < 1 or age_int > 120:
        return jsonify({"error": "Age must be between 1 and 120."}), 400

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO appointments (patient_name, age, doctor_name, appointment_date, symptoms)
            VALUES (?, ?, ?, ?, ?)
            """,
            (patient_name, age_int, doctor_name, appointment_date, symptoms),
        )

    return jsonify({"message": "Appointment saved successfully."}), 201


@app.get("/api/appointments")
def list_appointments() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT patient_name, age, doctor_name, appointment_date, symptoms, created_at
            FROM appointments
            ORDER BY id DESC
            """
        ).fetchall()
    return jsonify(rows_to_dict_list(rows))


@app.post("/api/referrals")
def create_referral() -> Any:
    payload = request.get_json(silent=True) or {}
    patient_name = str(payload.get("patientName", "")).strip()
    contact = str(payload.get("contact", "")).strip()
    reason = str(payload.get("reason", "")).strip()

    if not patient_name or not contact or not reason:
        return jsonify({"error": "Missing required referral fields."}), 400

    with get_conn() as conn:
        conn.execute(
            "INSERT INTO referrals (patient_name, contact, reason) VALUES (?, ?, ?)",
            (patient_name, contact, reason),
        )

    return jsonify({"message": "Referral submitted successfully."}), 201


@app.get("/api/referrals")
def list_referrals() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT patient_name, contact, reason, created_at
            FROM referrals
            ORDER BY id DESC
            """
        ).fetchall()
    return jsonify(rows_to_dict_list(rows))


@app.post("/api/admin/login")
def admin_login() -> Any:
    payload = request.get_json(silent=True) or {}
    username = str(payload.get("username", "")).strip()
    password = str(payload.get("password", "")).strip()

    if username == ADMIN_USERNAME and password == ADMIN_PASSWORD:
        session["is_admin"] = True
        session["admin_username"] = username
        return jsonify({"message": "Admin login successful.", "username": username})

    return jsonify({"error": "Invalid admin credentials."}), 401


@app.post("/api/admin/logout")
@admin_required
def admin_logout() -> Any:
    session.clear()
    return jsonify({"message": "Logged out successfully."})


@app.get("/api/admin/me")
def admin_me() -> Any:
    return jsonify(
        {
            "isAdmin": bool(session.get("is_admin")),
            "username": session.get("admin_username", ""),
        }
    )


@app.get("/api/admin/doctors")
@admin_required
def admin_list_doctors() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT id, name, specialty, timing, available FROM doctors ORDER BY id"
        ).fetchall()
    return jsonify(rows_to_dict_list(rows))


@app.post("/api/admin/doctors")
@admin_required
def admin_create_doctor() -> Any:
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name", "")).strip()
    specialty = str(payload.get("specialty", "")).strip()
    timing = str(payload.get("timing", "")).strip()
    available = 1 if bool(payload.get("available", True)) else 0

    if not name or not specialty or not timing:
        return jsonify({"error": "Doctor name, specialty, and timing are required."}), 400

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO doctors (name, specialty, timing, available)
            VALUES (?, ?, ?, ?)
            """,
            (name, specialty, timing, available),
        )

    return jsonify({"message": "Doctor added successfully."}), 201


@app.put("/api/admin/doctors/<int:doctor_id>")
@admin_required
def admin_update_doctor(doctor_id: int) -> Any:
    payload = request.get_json(silent=True) or {}
    name = payload.get("name")
    specialty = payload.get("specialty")
    timing = payload.get("timing")
    available = payload.get("available")

    updates: list[str] = []
    params: list[Any] = []

    if name is not None:
        name_value = str(name).strip()
        if not name_value:
            return jsonify({"error": "Doctor name cannot be empty."}), 400
        updates.append("name = ?")
        params.append(name_value)

    if specialty is not None:
        specialty_value = str(specialty).strip()
        if not specialty_value:
            return jsonify({"error": "Specialty cannot be empty."}), 400
        updates.append("specialty = ?")
        params.append(specialty_value)

    if timing is not None:
        timing_value = str(timing).strip()
        if not timing_value:
            return jsonify({"error": "Timing cannot be empty."}), 400
        updates.append("timing = ?")
        params.append(timing_value)

    if available is not None:
        updates.append("available = ?")
        params.append(1 if bool(available) else 0)

    if not updates:
        return jsonify({"error": "No fields provided for update."}), 400

    params.append(doctor_id)

    with get_conn() as conn:
        cursor = conn.execute(
            f"UPDATE doctors SET {', '.join(updates)} WHERE id = ?",
            tuple(params),
        )
        if cursor.rowcount == 0:
            return jsonify({"error": "Doctor not found."}), 404

    return jsonify({"message": "Doctor updated successfully."})


@app.delete("/api/admin/doctors/<int:doctor_id>")
@admin_required
def admin_delete_doctor(doctor_id: int) -> Any:
    with get_conn() as conn:
        cursor = conn.execute("DELETE FROM doctors WHERE id = ?", (doctor_id,))
        if cursor.rowcount == 0:
            return jsonify({"error": "Doctor not found."}), 404
    return jsonify({"message": "Doctor deleted successfully."})


@app.get("/api/admin/appointments")
@admin_required
def admin_list_appointments() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, patient_name, age, doctor_name, appointment_date, symptoms, created_at
            FROM appointments
            ORDER BY id DESC
            """
        ).fetchall()
    return jsonify(rows_to_dict_list(rows))


@app.get("/api/admin/referrals")
@admin_required
def admin_list_referrals() -> Any:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, patient_name, contact, reason, created_at
            FROM referrals
            ORDER BY id DESC
            """
        ).fetchall()
    return jsonify(rows_to_dict_list(rows))


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
