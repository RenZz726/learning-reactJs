import { useContext } from "react"
import { userContext } from "../context/UserContext";

export function Checkout() {
    const {user} = useContext(userContext);
    return (
        <div>Checkout as {user}</div>
    )
}