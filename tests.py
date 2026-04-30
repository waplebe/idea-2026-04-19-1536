import pytest
from app import app, db
from models import Task

@pytest.fixture
def test_db(app):
    db.drop_all()
    db.create_all()
    return db

def test_create_task(test_db):
    task = Task(title="Test Task", description="Test Description")
    db.session.add(task)
    db.session.commit()
    assert Task.query.get(task.id) == task

def test_get_task(test_db):
    task = Task(title="Existing Task", description="Existing Description")
    db.session.add(task)
    db.session.commit()
    retrieved_task = Task.query.get(task.id)
    assert retrieved_task.title == task.title
    assert retrieved_task.description == task.description

def test_update_task(test_db):
    task = Task(title="Original Task", description="Original Description")
    db.session.add(task)
    db.session.commit()
    updated_task = Task(title="Updated Task", description="Updated Description")
    db.session.add(updated_task)
    db.session.commit()
    retrieved_task = Task.query.get(task.id)
    assert retrieved_task.title == "Updated Task"
    assert retrieved_task.description == "Updated Description"

def test_delete_task(test_db):
    task = Task(title="Delete Task", description="Delete Description")
    db.session.add(task)
    db.session.commit()
    task.delete()
    db.session.commit()
    assert Task.query.get(task.id) is None

def test_404_not_found():
    with app.test_request_context('/tasks/999'):
        response = app.get('/tasks/999')
        assert response.status_code == 404
        assert response.json['error'] == 'Resource not found'

def test_400_bad_request():
    with app.test_request_context('/tasks', method='POST'):
        data = {'title': ''}
        response = app.request_context.push(data=data)
        assert response.status_code == 400
        assert response.json['error'] == 'Title is required'