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
    todo_id = db.execute('INSERT INTO todo (task, user_id) VALUES (?, ?)',
               (task.strip(), user_id)).lastrowid
    db.commit()
    return {'message': 'Todo created successfully.', 'id': todo_id}, 201


@bp.route('/<int:todo_id>', methods=['DELETE'])
@login_required
def delete_todo(todo_id):
    user_id = g.user["id"]
    db = get_db()

    row_count = db.execute('DELETE FROM todo WHERE id = ? AND user_id = ?', (todo_id, user_id)).rowcount
    if row_count == 0:
        return {'error': 'Todo not found or you do not have permission to delete it.'}, 404

    db.commit()
    return {'message': 'Todo deleted successfully.'}, 200


@bp.route('/<int:todo_id>', methods=['PUT'])
@login_required
def update_todo(todo_id):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return {'error': 'A valid JSON object is required.'}, 400

    task = data.get('task')

    if not isinstance(task, str) or not task.strip():
        return {'error': 'task is required and must be a string.'}, 400

    user_id = g.user["id"]
    db = get_db()

    row_count = db.execute('UPDATE todo SET task = ? WHERE id = ? AND user_id = ?',
                           (task.strip(), todo_id, user_id)).rowcount
    if row_count == 0:
        return {'error': 'Todo not found or you do not have permission to update it.'}, 404

    db.commit()
    return {'message': 'Todo updated successfully.'}, 200


@bp.route('/<int:todo_id>/complete', methods=['PATCH'])
@login_required
def complete_todo(todo_id):
    user_id = g.user["id"]
    db = get_db()
    
    todo = db.execute(
        'SELECT completed FROM todo WHERE id = ? AND user_id = ?', 
        (todo_id, user_id)
    ).fetchone()
    
    # 1. Check if the todo exists before accessing its columns
    if todo is None:
        return {'error': 'Todo not found or you do not have permission to complete it.'}, 404

    # 2. Use bracket notation instead of dot notation
    new_status = not todo['completed']
    
    db.execute(
        'UPDATE todo SET completed = ? WHERE id = ? AND user_id = ?', 
        (new_status, todo_id, user_id)
    )
    db.commit()
    
    return {
        'message': 'Todo status updated successfully.',
        'completed': new_status
    }, 200
