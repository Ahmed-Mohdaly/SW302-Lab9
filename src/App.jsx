import { useState } from "react";

import WelcomeTask from "./components/WelcomeTask";
import ControlledInputTask from "./components/ControlledInputTask";
import RegisterTask from "./components/RegisterTask";
import CounterButton from "./components/CounterButton";
import UserCardTask from "./components/UserCardTask";
import TodoListTask from "./components/TodoListTask";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((previousCount) => previousCount + 1);
  }

  return (
    <main className="container">
      <header className="page-header">
        <p className="eyebrow">SW302 · UI Development</p>
        <h1>Lab 9 – React</h1>
        <p>State, conditional rendering, controlled inputs, component communication, and lists.</p>
      </header>

      <section className="task-card">
        <h2>Task 1 – Conditional Rendering</h2>
        <WelcomeTask />
      </section>

      <section className="task-card">
        <h2>Task 2 – Controlled Input</h2>
        <ControlledInputTask />
      </section>

      <section className="task-card">
        <h2>Task 3 – Form Handling & Validation</h2>
        <RegisterTask />
      </section>

      <section className="task-card">
        <h2>Task 4 – Passing Functions (Child → Parent)</h2>
        <p className="count">Count: {count}</p>
        <CounterButton onIncrease={increase} />
      </section>

      <section className="task-card">
        <h2>Task 5 – Multiple State + Conditional Rendering</h2>
        <UserCardTask />
      </section>

      <section className="task-card">
        <h2>Task 6 – Rendering Lists using map()</h2>
        <TodoListTask />
      </section>
    </main>
  );
}

export default App;