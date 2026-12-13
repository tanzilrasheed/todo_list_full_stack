from todo_app.db import get_db

import sqlite3

from flask import Blueprint, request
from werkzeug.security import generate_password_hash

bp = Blueprint('auth', __name__, url_prefix='/auth')


@bp.route('/register', methods=['POST'])
def register():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return {'error': 'A valid JSON object is required.'}, 400
    
    name = data.get('name')
    username = data.get('username')
    password = data.get('password')

    if not isinstance(name, str) or not name.strip():
        return {'error': 'Name is required and must be a string.'}, 400
    if not isinstance(username, str) or not username.strip():
        return {'error': 'Username is required and must be a string.'}, 400
    if not isinstance(password, str) or not 6 <= len(password) <= 20:
        return {'error': 'Password is required and must be a string between 6 and 20 characters.'}, 400
    try:
        db = get_db()
        db.execute('INSERT INTO user (name, username, password) VALUES (?, ?, ?)',
                   (name.strip(), username.strip(), generate_password_hash(password)))
        db.commit()
        return {'message': 'User registered successfully.'}, 201
    except sqlite3.IntegrityError:
        return {'error': f'User {username} is already registered.'}, 409