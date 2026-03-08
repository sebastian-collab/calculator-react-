import React from 'react'
import styles from './ActionButton.module.css'
export default function ActionButton(props) {

  const buttonAction = () =>{
    props.onButton(props.value)
  }

  return (
    <div>
        <input 
          onClick={()=> buttonAction()} 
          type="button" 
          value={props.value} 
          className={styles.buttonStyle
        }/>
    </div>
  )
}
