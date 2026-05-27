import { useCallback, useEffect,useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [allowNumbers, setAllowNumbers] = useState(false);
  const [allowCharacters, setAllowCharacters] = useState(false);
  const [password,setPassword]=useState("")

  const passwordRef=useRef(null)

  const passwordGenerator=useCallback(()=>{
     let pass=""
     let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";


     if(allowNumbers) str+="0123456789"
     if(allowCharacters) str+="!@#$%^&*()_+";

     for(let i=1;i<=length;i++){
     let char=Math.floor(Math.random()*str.length)+1
     pass+=str.charAt(char)
     }

     setPassword(pass)

  },[length,allowCharacters,allowNumbers])

  useEffect(()=>{
     passwordGenerator()
  },[length,allowCharacters,allowNumbers])

  const copyClipboard=()=>{
    passwordRef.current?.focus();
    passwordRef.current?.select()
    navigator.clipboard.writeText(password)
  }

  return (
    <>
      <div className="bg-black h-screen flex justify-center flex-col items-center gap-20">
        <h1 className="text-2xl text-center font-bold text-white p-3 bg-amber-400 rounded-xl ">
          Password Generator
        </h1>

        <div className="w-140 rounded-xl h-30 bg-gray-700 text-white p-6">
          <div className="">
            <input type="text" className="bg-white rounded-xl w-100 h-7 m-3 text-black px-3 selection:bg-gray-300" ref={passwordRef} value={password} readOnly/>
            <button className="bg-blue-500 h-8 px-5 rounded-xl" onClick={copyClipboard}>Copy</button>
          </div>

          <div className="flex items-center justify-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={length}
              id="lengthInput"
              onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="lengthInput">Length: {length}</label>
            <input type="checkbox" id="numberInput" checked={allowNumbers} onChange={()=>setAllowNumbers((prev)=>!prev)} />
             <label htmlFor="numberInput">Numbers</label>
             <input type="checkbox" id="characterInput" checked={allowCharacters} onChange={()=>setAllowCharacters((prev)=>!prev)} />
              <label htmlFor="characterInput">Characters</label>
            
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
