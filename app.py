from flask import Flask, render_template, request
import sqlite3
import os

app = Flask(__name__)

# ---------- DATABASE SETUP ----------
def get_db():
    return sqlite3.connect("database/scores.db")

def init_db():
    os.makedirs("database", exist_ok=True)
    db = get_db()
    cursor = db.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS scores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            score INTEGER
        )
    """)
    db.commit()
    db.close()

# ---------- ROUTES ----------
@app.route("/")
def login():
    return render_template("login.html")

@app.route("/dashboard", methods=["POST"])
def dashboard():
    name = request.form["username"]
    return render_template("dashboard.html", name=name)

@app.route("/learn")
def learn():
    return render_template("learn.html")

@app.route("/drill", methods=["GET", "POST"])
def drill():
    name = request.args.get("name", "")
    return render_template("drill.html", name=name)

@app.route("/result", methods=["POST"])
def result():
    name = request.form["username"]
    answer = request.form["answer"]
    score = 10 if answer == "correct" else 0

    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        "INSERT INTO scores (name, score) VALUES (?, ?)",
        (name, score)
    )
    db.commit()
    db.close()

    return render_template("result.html", score=score)

@app.route("/admin")
def admin():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT name, score FROM scores")
    data = cursor.fetchall()
    db.close()
    return render_template("admin.html", data=data)

# ---------- RUN ----------
if __name__ == "__main__":
    init_db()
    app.run(debug=True)
