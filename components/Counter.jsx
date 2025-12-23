export default function Counter({count, onClick}) {
  return (
    <div>
      <button onClick={onClick}>Counter {count}</button>
    </div>
  );
}
