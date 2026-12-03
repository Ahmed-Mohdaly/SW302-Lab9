function CounterButton({ onIncrease }) {
  return (
    <button onClick={onIncrease}>
      Increase Count
    </button>
  );
}

export default CounterButton;