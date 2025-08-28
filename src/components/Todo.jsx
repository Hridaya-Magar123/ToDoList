import { useState } from 'react';
// import Trustify from 'trustify'; // Uncomment if Trustify is installed

function Todo({ todos, addTodo, updateTodo, deleteTodo, toggleTodo, username }) {
  const [showAddBox, setShowAddBox] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [search, setSearch] = useState('');
  const [editTask, setEditTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('Medium');
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo(title.trim(), description.trim(), priority);
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setShowAddBox(false);
    // Trustify.success('Task added successfully!');
  };
  const openEditBox = (todo) => {
    setEditTask(todo);
    setEditTitle(todo.text);
    setEditDescription(todo.description);
    setEditPriority(todo.priority);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    updateTodo(editTask.id, editTitle.trim(), editDescription.trim(), editPriority);
    setEditTask(null);
    // Trustify.success('Task updated successfully!');
  };

  const handleDelete = () => {
    if (deleteTaskId !== null) {
      deleteTodo(deleteTaskId);
      setDeleteTaskId(null);
      // Trustify.success('Task deleted successfully!');
    }
  };

  // Sort: important (High) first, then Medium
  const sortedTodos = [...todos].sort((a, b) => {
    if (a.priority === 'High' && b.priority !== 'High') return -1;
    if (a.priority !== 'High' && b.priority === 'High') return 1;
    return 0;
  });

  const filtered = sortedTodos.filter(todo =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="todo-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      {/* Add Task Modal Box */}
      {showAddBox && (
        <div className="add-box">
          <div className="add-box-header">
            <span>Add Task</span>
            <button onClick={() => setShowAddBox(false)}>X</button>
          </div>
          <form onSubmit={handleAdd}>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setPriority(priority === 'High' ? 'Medium' : 'High')}
              className="priority-toggle"
            >
              {priority === 'High' ? 'important' : 'normal'}
            </button>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      )}

      {/* Edit Task Modal Box */}
      {editTask && (
        <div className="add-box">
          <div className="add-box-header">
            <span>Edit Task</span>
            <button onClick={() => setEditTask(null)}>X</button>
          </div>
          <form onSubmit={handleEdit}>
            <input
              type="text"
              placeholder="Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <textarea
              placeholder="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setEditPriority(editPriority === 'High' ? 'Medium' : 'High')}
              className="priority-toggle"
            >
              {editPriority === 'High' ? 'important' : 'normal'}
            </button>
            <button type="submit" className="submit-btn">Update</button>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTaskId !== null && (
        <div className="add-box">
          <div className="add-box-header">
            <span>Delete Task</span>
            <button onClick={() => setDeleteTaskId(null)}>X</button>
          </div>
          <div style={{ background: '#fff', padding: '24px 18px', borderRadius: '12px', minWidth: '320px', textAlign: 'center' }}>
            <p>Are you sure you want to delete this task?</p>
            <button className="submit-btn" style={{ marginRight: 12 }} onClick={handleDelete}>Yes, Delete</button>
            <button className="priority-toggle" onClick={() => setDeleteTaskId(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Main Panel */}
      <div className="main-panel" style={{ margin: '0 auto' }}>
        <h1 className="title">Todo List</h1>

        {/* Search and Add */}
        <div className="search-add">
          <input
            type="text"
            placeholder="search......."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setShowAddBox(true)}>Add</button>
        </div>

        {/* Task Grid with 3 columns */}
        <div className="task-columns">
          {filtered.map((todo, idx) => (
            <div
              className="task-card"
              key={todo.id}
              data-priority={todo.priority}
              data-completed={todo.completed ? "true" : "false"}
            >
              <p><strong>Title:</strong> {todo.text}</p>
              <p><strong>Description:</strong><br /> {todo.description}</p>
              <div className="card-actions">
                <button onClick={() => openEditBox(todo)}>Edit</button>
                <button onClick={() => setDeleteTaskId(todo.id)}>Delete</button>
                <button
                  style={{ background: todo.completed ? '#388e3c' : '#1976d2' }}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.completed ? 'Mark Incomplete' : 'Mark Complete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Todo;
