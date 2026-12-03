import { useState } from "react";

function RegisterTask() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.includes("@")) {
      setMessage("Invalid email format");
    } else if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
    } else {
      setMessage("Registration successful!");
    }
  }

  return (
    <div className="task-content">
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit">Register</button>
      </form>

      {message && <p role="status">{message}</p>}
    </div>
  );
}

export default RegisterTask;