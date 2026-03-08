import { useState } from 'react'
import './App.css'
import ActionButton from './components/ActionButton'
import DispalyArea from './components/DispalyArea'

function App() {
  const [display, setDisplay] = useState(0)

  const onNumberClick = (number) => {
     setDisplay(display == 0 ? number : display + number);
  }

  const onActionClick = (action) => {
      setDisplay(display + action);
  }

  const sum = (val) =>{
    let num = 0
    let action = ""
    for(var i=0; i<val.length; i++){
      if(!isNaN(val[i])){
        if(num == 0){
          num = val[i]
        }else{

          switch(action){
            case "+":
              num = Number(num) + Number(val[i])
              break;
            case "-":
              num = Number(num) - Number(val[i])
              break;
            case "*":
              num = Number(num) * Number(val[i])
              break;
            case "/":
              num = Number(num) / Number(val[i])
              break;
          }
        }
      }else{
        action = val[i]
      }
    }
    setDisplay(num);
  }

  const onEqualClick = () => {
    const parts = display.match(/(\d+|\+|\-|\*|\/)/g);
    console.log(parts);
    if(parts.length == 0){
      setDisplay(0);
      return;
    }else if(parts.length > 2){
      if(!isNaN(parts[0]) && !isNaN(parts[parts.length - 1])){
        sum(parts)
      }else{
        setDisplay("Error");
        setTimeout(() => {
          setDisplay(0);
        }, 500);
      }
    }
  }

  const onClearClick = () => {
    setDisplay(0)
  }

  return (
    <div className="container">

      <div className='calFrame'>
          <div className="top">
            <DispalyArea displayData={display} />
          </div>
          <div className="bottom">
              <ActionButton onButton={onActionClick} type="action" value="+" />
              <ActionButton onButton={onActionClick} type="action" value="-" />
              <ActionButton onButton={onActionClick} type="action" value="*" />
              <ActionButton onButton={onActionClick} type="action" value="/" />
              <ActionButton onButton={onNumberClick} type="number" value="1" />
              <ActionButton onButton={onNumberClick} type="number" value="2" />
               <ActionButton onButton={onNumberClick} type="number" value="3" />
              <ActionButton onButton={onNumberClick} type="number" value="4" />
              <ActionButton onButton={onNumberClick} type="number" value="5" />
              <ActionButton onButton={onNumberClick} type="number" value="6" />
               <ActionButton onButton={onNumberClick} type="number" value="7" />
              <ActionButton onButton={onNumberClick} type="number" value="8" />
              <ActionButton onButton={onNumberClick} type="number" value="9" />
              <ActionButton onButton={onNumberClick} type="number" value="0" />

              <ActionButton onButton={onEqualClick} type="equal" value="=" />
               <ActionButton onButton={onClearClick} type="clear" value="C" />

             
          </div>
       
       
      </div>
    
    </div>
  )
}

export default App
