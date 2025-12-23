import {useState, useContext} from "react"
import { userContext } from "../context/UserContext";
export default function Login() {
    const {user, setUser} = useContext(userContext);
    const [value, setValue] = useState("guest");
    function handleClick(e) {
        e.preventDefault();
        setUser(value);
    }
  return (
    <div>
      <form>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" onClick={handleClick}>Submit</button>
      </form>
    </div>
  );
}
