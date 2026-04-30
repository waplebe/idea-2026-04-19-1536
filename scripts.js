document.addEventListener('DOMContentLoaded', function() {
    const taskList = document.getElementById('task-list');
    const newTaskForm = document.getElementById('new-task-form');

    // Fetch tasks from the API
    fetch('/tasks')
        .then(response => response.json())
        .then(tasks => {
            taskList.innerHTML = '';
            tasks.forEach(task => {
                const listItem = document.createElement('li');
                listItem.textContent = `${task.title} - ${task.description}`;
                taskList.appendChild(listItem);
            });
        })
        .catch(error => {
            console.error('Error fetching tasks:', error);
            taskList.innerHTML = 'Error loading tasks.';
        });

    // Add new task
    newTaskForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;

        if (!title) {
            alert('Title is required.');
            return;
        }

        fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title: title, description: description })
        })
        .then(response => response.json())
        .then(task => {
            console.log('Task created:', task);
            document.getElementById('title').value = '';
            document.getElementById('description').value = '';
            fetch('/tasks')
                .then(response => response.json())
                .then(tasks => {
                    taskList.innerHTML = '';
                    tasks.forEach(t => {
                        const listItem = document.createElement('li');
                        listItem.textContent = `${t.title} - ${t.description}`;
                        taskList.appendChild(listItem);
                    });
                });
        })
        .catch(error => {
            console.error('Error creating task:', error);
            alert('Error creating task.');
        });
    });
});