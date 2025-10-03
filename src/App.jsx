import { useState } from "react";

function App() {
  // Ahora cada tarea es un objeto
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Aprender React', completed: false },
    { id: 2, text: 'Hacer la compra', completed: true },
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskText.trim() === '') return;

    const newTask = {
      id: Date.now(), // Usamos un timestamp como ID único
      text: newTaskText,
      completed: false,
    };

    setTasks((current) => [...current, newTask]);
    setNewTaskText('');
  };

  const handleChange = (e) => setNewTaskText(e.target.value);

  // Función para marcar una tarea como completada o no
  const toggleTaskCompletion = (taskId) => {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  // Función para eliminar una tarea
  const deleteTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  };

  return (
    <main style={{ padding: '1rem', maxWidth: 720, margin: '0 auto' }}>
      <h1>Lista de Tareas</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem', display: 'flex', gap: '8px' }}>
        <input
          value={newTaskText}
          onChange={handleChange}
          placeholder="Nueva tarea..."
          aria-label="Nueva tarea"
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit">Agregar</button>
      </form>

      <section>
        <h2>Mis Tareas</h2>
        {tasks.length === 0 ? (
          <p>No hay tareas aún.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {tasks.map((task) => (
              <TodoItem
                key={task.id}
                task={task}
                onToggle={() => toggleTaskCompletion(task.id)}
                onDelete={() => deleteTask(task.id)}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

// Este es nuestro nuevo componente. Recibe `task`, `onToggle` y `onDelete` como props.
function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0' }}>
      <input type="checkbox" checked={task.completed} onChange={onToggle} />
      <span style={{ flex: 1, textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</span>
      <button onClick={onDelete} aria-label={`Eliminar ${task.text}`}>Eliminar</button>
    </li>
  );
}

export default App;
