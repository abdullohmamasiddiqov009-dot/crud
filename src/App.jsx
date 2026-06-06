import React from "react";
import { useState } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
function App() {
  let [text, setText] = useState("salom");
  let [password,setShowpassword, ] = useState();
  let [password,setpassword, ] = useState();
  let
  return (
    <div className="text-center">
      <input
        type="text"
        placeholder="text yoz"
        className="text-5xl my-5 border w-100"
        onChange={(e) => {
          setText(e.target.value);
        }}
      />
      <h1>{text}</h1>

      <label>
        <div className="border-2 border-black px-5 py-2.5 flex w-75 justify-between">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password"
            className=" border-none outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />
          {showPassword ? (
            <FaRegEyeSlash onClick={setShowpassword(!setPassword)} />
          ) : (
            <FaRegEyeSlash onClick={() => setShowpassword(!setPassword)} />
          )}
        </div>
      </label>
    </div>
  );
}

export default App;
