from todo_app.db import get_db

import sqlite3

from flask import Blueprint, request, session, g
from werkzeug.security import generate_password_hash, check_password_hash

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
        session.clear()
        session['user_id'] = db.execute('SELECT id FROM user WHERE username = ?', (username.strip(),)).fetchone()['id']
        return {'message': 'User registered successfully.'}, 201
    except sqlite3.IntegrityError:
        return {'error': f'User {username} is already registered.'}, 409


@bp.route('/login', methods=['POST'])
def login():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return {'error': 'A valid JSON object is required.'}, 400
    
    username = data.get('username')
    password = data.get('password')

    if not isinstance(username, str) or not username.strip():
        return {'error': 'Username is required and must be a string.'}, 400
    if not isinstance(password, str) or not 6 <= len(password) <= 20:
        return {'error': 'Password is required and must be a string between 6 and 20 characters.'}, 400

    db = get_db()
    user = db.execute(
        'SELECT * FROM user WHERE username = ?', (username.strip(),)
    ).fetchone()

    if user is None:
        return {'error': 'Incorrect username.'}, 401
    elif not check_password_hash(user['password'], password):
        return {'error': 'Incorrect password.'}, 401

    session.clear()
    session['user_id'] = user['id']
    return {'message': 'Login successful.'}, 200

@bp.route('/logout', methods=['POST'])
def logout():
    session.clear()
    return {'message': 'Logout successful.'}, 200

@bp.before_app_request
def load_logged_in_user():
    user_id = session.get('user_id')

    if user_id is None:
        g.user = None
    else:
        g.user = get_db().execute(
            'SELECT * FROM user WHERE id = ?', (user_id,)
        ).fetchone()


@bp.route('/me', methods=['GET'])
def get_current_user():
    if g.user is None:
        return {'error': 'Unauthorized access. Please log in.'}, 401

    user_info = {
        'id': g.user['id'],
        'name': g.user['name'],
        'username': g.user['username']
    }
    return {'user': user_info}, 200

def login_required(view):
    """View decorator that redirects anonymous users to the login page."""
    from functools import wraps

    @wraps(view)
    def wrapped_view(**kwargs):
        if g.user is None:
            return {'error': 'Unauthorized access. Please log in.'}, 401

        return view(**kwargs)

    return wrapped_view