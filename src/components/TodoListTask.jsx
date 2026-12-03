function TodoListTask() {
  const todos = [
    { id: 1, title: "Study React" },
    { id: 2, title: "Finish Lab 9" },
    { id: 3, title: "Prepare for quiz" },
  ];

  return (
    <div className="task-content">
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoListTask;