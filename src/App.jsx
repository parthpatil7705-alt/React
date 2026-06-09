import { useState, useCallback, useEffect } from 'react'
import './App.css'

function App() {
  const [Length, setLength] = useState(8)
  const [numberAllow, setNumberAllow] = useState(false)
  const [characterAllow, setCharacterAllow] = useState(false)
  const [password, setPassword] = useState('')

  const passwordGenerator = useCallback(() => {
    let password = ''
    let string= 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if (numberAllow) {
      string += '0123456789'
    }
    if (characterAllow) {
      string += '!@#$%^&*()_+'
    }
    for(let i = 1; i <= Length; i++){
      let char = (Math.random() * string.length + 1)
      password += string.charAt(char)
    }

    setPassword(password)

  }, [Length, numberAllow, characterAllow, setPassword]) 

  useEffect(() => {
    passwordGenerator()
  }, [Length, numberAllow, characterAllow, passwordGenerator]) 

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-md px-4 py-3 my-8 bg-gray-800'>
        <h1 className='text-4xl text-center text-white'>Password Generator</h1>
        <div className='w-full max-w-md mx-auto shadow-md px-4 my-8 text-grey-100 bg-white rounded-md'>
          <div className='flex shadow rounded-md overflow-hidden mb-4'>
            <input type="text"
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='password'
            readOnly /> 
            <button className='bg-blue-500 text-white px-4 py-3'>copy</button> 
          </div>  
        </div>

        <div className='flex text-sm gap-x-2'>
            <div className='flex items-center gap-x-1 text-white'>
              <input type="range"
              min={6}
              max={20}
              value={Length}
              className='cursor-pointer'
              onChange={(e) => {setLength(e.target.value)}} />

              <label>Length: {Length}</label>
            </div>

            <div className='flex text-sm gap-x-2 text-white'>
              <input 
                type='checkbox'
                defaultChecked={numberAllow}
                id='numberInput'
                onChange={() => {
                   setNumberAllow((prev) => !prev);
                  }
                }
              />
              <label>Number</label>
            </div>

            <div className='flex text-sm gap-x-2 text-white'>
              <input 
                type='checkbox'
                defaultChecked={characterAllow}
                id='characterInput'
                onChange={() => {
                   setCharacterAllow((prev) => !prev);
                  }
                }
              />
              <label>Symbol</label>
            </div>
          </div>

      </div>
      
    </>
  )
}

export default App
