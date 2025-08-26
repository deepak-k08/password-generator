import { useState, useCallback,useEffect, useRef } from "react";

import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }
    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  useEffect(()=>{
    passwordGenerator()
  },[length,charAllowed,numberAllowed,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,20);
    window.navigator.clipboard.writeText(password)
  } ,[password])

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
    <div className="w-full max-w-md mx-auto shadow-lg rounded-2xl px-6 py-6 bg-gray-900 text-orange-400">
      
      <h1 className="text-white text-2xl font-bold text-center mb-6">
      Password Generator
      </h1>

     
      <div className="flex shadow-md rounded-lg overflow-hidden mb-6">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-3 text-lg bg-gray-700 text-white rounded-l-lg"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2 transition duration-200 rounded-r-lg"
        >
          Copy
        </button>
      </div>

      <div className="space-y-4">
    
        <div className="flex items-center gap-x-3">
          <input
            type="range"
            min={6}
            max={50}
            value={length}
            className="cursor-pointer w-full accent-orange-400"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label className="text-white font-medium">Length: {length}</label>
        </div>

   
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            className="w-4 h-4 accent-orange-500 cursor-pointer"
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label htmlFor="numberInput" className="text-white font-medium">
            Include Numbers
          </label>
        </div>

      
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={charAllowed}
            id="characterInput"
            className="w-4 h-4 accent-orange-500 cursor-pointer"
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label htmlFor="characterInput" className="text-white font-medium">
            Include Special Characters
          </label>
        </div>
      </div>
    </div>
  </div>
);

}

export default App;
