# Tasks for Gastown

This file lists intentional bugs and TODOs that Gastown can work on.

## Bugs to Fix

1. **addTask doesn't return task ID** - The method should return the ID of the newly created task
2. **completeTask crashes on non-existent task** - Should handle gracefully and return null
3. **deleteTask doesn't actually delete** - It finds the task but never removes it from the array

## Features to Add

1. **Filter tasks by completion status** - Add a `completed` parameter to listTasks()
2. **Update task method** - Implement updateTask(id, title, description) to modify existing tasks
3. **Task validation** - Ensure tasks have non-empty titles
4. **Sorting** - Add ability to sort tasks by date or title

## Stretch Goals

- Add persistence (save to file)
- Add due dates to tasks
- Add priority levels
- Add tags/categories
