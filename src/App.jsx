import { useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import Navbar from './components/Navbar'


function App() {
   const [input, setinput] = useState('0')

   const handlenegative=()=>{
      const first=Number(input)
      const res=-first
      const final=Number(res)
      setinput(final)
   }

   const handleinput=(e)=>{
      if(e==='.'){
         const first=String(input)
         const res=first+String('.')
         setinput(res)
         return
      }
    const first=String(input)
    const res=first+String(e)
    const final=Number(res)
       setinput(final)
   }
   
  const firstinput = useRef(0);
  const op = useRef('');

   const operation=(ip)=>{
    firstinput.current=Number(input)
    setinput('')
    op.current=ip
   }

    const result = () => {
    const secondinput = Number(input);
    let finalres = 0;

    if (op.current === '+') {
      finalres = firstinput.current + secondinput;
    }
    if(op.current==='-'){
      finalres=firstinput.current-secondinput
    }
    if(op.current==='/'){
      finalres=firstinput.current/secondinput
    }
    if(op.current==='X'){
      finalres=firstinput.current*secondinput
    }
    if(op.current==='%'){
      finalres=firstinput.current%secondinput
    }
    setinput(String(finalres));
  };

  return (
    <>
<Navbar/>
     <div className='border m-6 mx-auto w-80 h-[64.5vh] pr-1 shadow-xl rounded'>

        <div className=' w-80 h-[25vh]  rounded  text-5xl relative'>
          <span className='absolute right-1 bottom-1.5'>{input}</span>
          
        </div>
      
        
        <div className="row1 flex gap-x-1">
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 ml-1 hover:bg-slate-200' onClick={()=>{operation('%')}}>%</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200'>CE</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{setinput('0')}}>C</button>
  <button className='border bg-slate-100 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{operation('/')}}>/</button>
        </div>
        <div className="row1 flex gap-x-1">
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 ml-1 hover:bg-slate-200' onClick={()=>{handleinput(7)}}>7</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{handleinput(8)}}>8</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{handleinput(9)}}>9</button>
  <button className='border bg-slate-100 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{operation('X')}}>X</button>
        </div>
        <div className="row1 flex gap-x-1">
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 ml-1 hover:bg-slate-200'onClick={()=>{handleinput(4)}}>4</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200'onClick={()=>{handleinput(5)}}>5</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200'onClick={()=>{handleinput(6)}}>6</button>
  <button className='border bg-slate-100 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{operation('-')}}>-</button>
        </div>
        <div className="row1 flex gap-x-1">
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 ml-1 hover:bg-slate-200'onClick={()=>{handleinput(1)}}>1</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200'onClick={()=>{handleinput(2)}}>2</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200'onClick={()=>{handleinput(3)}}>3</button>
  <button className='border bg-slate-100 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{operation('+')}}>+</button>
        </div>
        <div className="row1 flex gap-x-1">
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 ml-1 hover:bg-slate-200' onClick={handlenegative}>+/-</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{handleinput(0)}}>0</button>
  <button className='border bg-slate-50 rounded w-20 h-12 my-0.5 hover:bg-slate-200' onClick={()=>{handleinput('.')}}>.</button>
  <button className='border bg-blue-500 text-white rounded w-20 h-12 my-0.5 hover:bg-blue-400'onClick={result}>=</button>
        </div>

     </div>

    </>
  )
}

export default App
