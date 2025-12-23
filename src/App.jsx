import { useState } from "react";
import { Checkout } from "./components/Checkout";
import Login from "./components/Login";
import { UserContext, UserProvider } from "./context/UserContext";

function App() {
  return (
    <div>
      <UserProvider>
        <Login />
        <Checkout />
      </UserProvider>
    </div>
  );
}

export default App;
