from flask import Blueprint, g, request

from todo_app.auth import login_required

from todo_app.db import get_db

bp = Blueprint('todo', __name__, url_prefix='/todo')

@bp.route('/', methods=['GET'])
@login_required
def get_todos():
    user_id = g.user["id"]
    db = get_db()
    todos = db.execute('SELECT * FROM todo WHERE user_id = ?', (user_id,)).fetchall()
    return {'todos': [dict(todo) for todo in todos]}, 200


@bp.route('/', methods=['POST'])
@login_required
def create_todo():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return {'error': 'A valid JSON object is required.'}, 400

    task = data.get('task')

    if not isinstance(task, str) or not task.strip():
        return {'error': 'task is required and must be a string.'}, 400

    user_id = g.user["id"]
    db = get_db()
    db.execute('INSERT INTO todo (task, user_id) VALUES (?, ?)',
               (task.strip(), user_id))
    db.commit()
    return {'message': 'Todo created successfully.'}, 201
