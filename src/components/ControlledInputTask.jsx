import { useState } from "react";

function ControlledInputTask() {
  const [username, setUsername] = useState("");

  return (
    <div className="task-content">
      <label htmlFor="username">Username</label>
      <input
        id="username"
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <p>Current value: {username}</p>
    </div>
  );
}

export default ControlledInputTask;