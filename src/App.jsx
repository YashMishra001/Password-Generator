import React, { useState, useCallback, useEffect, useRef } from 'react'

const App = () => {
  const [length, setLength] = useState(8)
  const [numberAllow, setnumberAllow] = useState(false)
  const [charAllow, setcharAllow] = useState(false)
  const [Password, setpassword] = useState("")
  const passwordRef = useRef(null);


  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllow) str += "0123456789";
    if (charAllow) str += "!@#$%^&*()/*-+{}|:[]<>/~\\;',./";

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setpassword(pass);
  }, [length, numberAllow, charAllow]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllow, charAllow, generatePassword]);

  const copyToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
  window.navigator.clipboard.writeText(Password);
}, [Password]);



  return (
    <div className="d-flex justify-content-center align-items-center mt-4 w-100">
      <div className="border border-2 border-white rounded p-4 d-flex flex-column gap-4">
        <h1 className="w-100 text-white text-center fs-1">Password Generator</h1>
        <div className="d-flex flex-column">
          <div className="w-100 d-flex justify-content-center align-items-center rounded shadow p-3 gap-2 mb-3">
            <input
              type="text"
              className="form-control w-75 me-2 text-dark"
              value={Password}
              placeholder="Password"
              ref={passwordRef}
              readOnly
            />
            <button
                          className="btn btn-outline-light"
                          onClick={copyToClipboard}
                          disabled={!Password}
            >
                          Copy
            </button>

          </div>

          <div className="d-flex  gap-2">
            <div className="d-flex align-items-center gap-2">
              <input
                type="range"
                min={8}
                max={100}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="form-range"
              />
              <label className="text-white mb-0">{length}</label>
            </div>

            <div className="d-flex align-items-center gap-2">
              <input
                type="checkbox"
                checked={numberAllow}
                id="numberInput"
                onChange={() => setnumberAllow((prev) => !prev)}
              />
              <label htmlFor="numberInput" className="text-white mb-0">
                Numbers
              </label>
            </div>

            <div className="d-flex align-items-center gap-2">
              <input
                type="checkbox"
                checked={charAllow}
                id="charInput"
                onChange={() => setcharAllow((prev) => !prev)}
              />
              <label htmlFor="charInput" className="text-white mb-0">
                Special Characters
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default App;
