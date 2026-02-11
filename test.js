// Simple test suite
const TaskManager = require('./index.js');

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function runTests() {
  console.log('Running tests...\n');

  // Test 1: Add task
  console.log('Test 1: Adding a task');
  const manager = new TaskManager();
  const taskId = manager.addTask('Test task', 'This is a test');
  assert(taskId !== undefined, 'addTask should return task ID');
  assert(manager.tasks.length === 1, 'Should have 1 task');
  console.log('✓ Test 1 passed\n');

  // Test 2: Complete task
  console.log('Test 2: Completing a task');
  const task = manager.completeTask(1);
  assert(task.completed === true, 'Task should be marked as completed');
  console.log('✓ Test 2 passed\n');

  // Test 3: Complete non-existent task
  console.log('Test 3: Completing non-existent task should not crash');
  try {
    manager.completeTask(999);
    console.log('✓ Test 3 passed\n');
  } catch (e) {
    console.log('✗ Test 3 failed: crashed when completing non-existent task\n');
    throw e;
  }

  // Test 4: Delete task
  console.log('Test 4: Deleting a task');
  manager.deleteTask(1);
  assert(manager.tasks.length === 0, 'Task should be deleted');
  console.log('✓ Test 4 passed\n');

  console.log('All tests passed!');
}

try {
  runTests();
} catch (e) {
  console.error('\nTest suite failed:', e.message);
  process.exit(1);
}
