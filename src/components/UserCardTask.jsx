import { useState } from "react";

function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div className="task-content">
      <label htmlFor="user-name">Name</label>
      <input
        id="user-name"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label htmlFor="user-age">Age</label>
      <input
        id="user-age"
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(event) => setAge(event.target.value)}
      />

      <button onClick={() => setShow(!show)}>Toggle Info</button>

      {show && <p>{name} is {age} years old.</p>}
    </div>
  );
}

export default UserCardTask;