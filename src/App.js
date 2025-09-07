import React, { useState } from 'react';
import { UC, LC, NC, SC } from './data/PassChar.jsx';
import './App.css';

function App() {
  // let p="innovationtech";
  // let n= p.charAt( Math.floor(Math.random()*p.length))
  // console.log( n ) //4.1 //4.9 //4 //5.3 //5

    let [uppercase,setUppercase]=useState(false)
    let [lowercase,setLowercase]=useState(false)
    let [number,setNumber]=useState(false)
    let [symbols,setSymbols]=useState(false)
    let [passwordlen,setPasswordLen]=useState(10)
    let [fpass,setPass]=useState('')

    let createPassword=()=>{
      let finalPass=''
      let charSet=''
        if (uppercase || lowercase || number || symbols) {
        if(uppercase) charSet+=UC;
        if(lowercase) charSet+=LC;
        if(number) charSet+=NC;
        if(symbols) charSet += SC;
        console.log(charSet);
        for(let i=0;i<passwordlen;i++){
        finalPass+=charSet.charAt( Math.floor(Math.random()*charSet.length) )
      }

      setPass(finalPass)
      }

      else{
        alert("Please one CheckBox....")
      }
    }

    let copyPass=()=>{
        navigator.clipboard.writeText(fpass)
      }

  return (
    <>
    <div className="passwordbox">
      <h2>Password Generator</h2>

      <div className="passwordboxin">
        <input type='text' readOnly value={fpass}/>   
        <button onClick={copyPass}> copy </button>
      </div>

      <div className="passlength">
        <label>Password length</label>
        <input type='number' max={20} main={10} value={passwordlen} 
        onChange={(event)=>setPasswordLen(event.target.value)}
        />
      </div>

    <div className="passlength">
        <label>Include uppercase letters</label>
        <input type='checkbox' checked={uppercase} onChange={()=>setUppercase(!uppercase)} />
      </div>

       <div className="passlength">
        <label>Include lowercase letters</label>
        <input type='checkbox' checked={lowercase} onChange={()=>setLowercase(!lowercase)} />
      </div>

      <div className="passlength">
        <label>Include numbers</label>
        <input type='checkbox' checked={number} onChange={()=>setNumber(!number)} />
      </div>

       <div className="passlength">
        <label>Include symbols</label>
        <input type='checkbox' checked={symbols} onChange={()=>setSymbols(!symbols)} />
      </div>
      <button className='btn' onClick={createPassword}>
        Generator Password
      </button>

    </div>
    </>
  );
}

export default App;
