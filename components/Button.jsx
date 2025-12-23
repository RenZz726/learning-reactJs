import { useState } from "react";

export default function Button() {
  const list = ["apple", "orange", "grape"];
  const [show, changeState] = useState(false);
  function showItems() {
    changeState(!show);
  }
  return (
    <>
      <button onClick={showItems} className="button">
        Add
      </button>

      {show && (
        <ul>
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </>
  );
}
