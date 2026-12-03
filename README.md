# SW302 – UI Development | Lab 9

A React implementation of the six Lab 9 tasks:
1. Conditional rendering with `useState`
2. Controlled input
3. Form submission and validation
4. Passing a function from Parent to Child through props
5. Multiple state variables and conditional rendering
6. Rendering arrays with `.map()` and unique `key` props

## Requirements

- Node.js (recommended: current LTS)
- npm

## Run locally

Open a terminal in the project folder (the folder containing `package.json`), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal (usually `http://localhost:5173`).

Important: this project includes `vite.config.js`, which enables the React plugin and JSX transform.

## Build

```bash
npm run build
```

## Project structure

```text
sw302_lab9_react/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── style.css
    └── components/
        ├── WelcomeTask.jsx
        ├── ControlledInputTask.jsx
        ├── RegisterTask.jsx
        ├── CounterButton.jsx
        ├── UserCardTask.jsx
        └── TodoListTask.jsx
```

## Notes

- Task 4 keeps the `count` state in `App.jsx` (the parent), then passes the `increase` function to `CounterButton` as a prop.
- Task 3 performs the exact basic validation requested in the lab. It is a front-end exercise only; it does not create a real account or connect to a backend.
- Each task is kept in its own component file for clarity.
