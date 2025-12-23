import { useState } from "react";
import Button from "../components/Button";
import Counter from "./Counter";
export default function Homepage() {
  const [count, updater] = useState(0);

  function increment() {
    updater(count + 1);
  }

  return (
    <div>
      <h1>Hello Everyone</h1>
      <Button />
      <Counter count={count} onClick={increment} />
      <Counter count={count} onClick={increment} />
       {count}
    </div>
  );
}
