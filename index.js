// Simple task manager with intentional bugs

class TaskManager {
  constructor() {
    this.tasks = [];
  }

  // BUG: This doesn't return the task ID
  addTask(title, description) {
    const task = {
      id: this.tasks.length + 1,
      title: title,
      description: description,
      completed: false,
      createdAt: new Date()
    };
    this.tasks.push(task);
  }

  // BUG: This crashes if task doesn't exist
  completeTask(id) {
    const task = this.tasks.find(t => t.id === id);
    task.completed = true;
    return task;
  }

  // TODO: Implement filtering by completion status
  listTasks() {
    return this.tasks;
  }

  // BUG: This doesn't actually remove the task
  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index > -1) {
      return this.tasks[index];
    }
    return null;
  }

  // TODO: Add ability to update task title and description
}

module.exports = TaskManager;
