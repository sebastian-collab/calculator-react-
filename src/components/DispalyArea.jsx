import React from 'react'
import styles from './DisplayArea.module.css'

export default function DispalyArea({displayData}) {
  return (
    <div className={styles.display}>
      {displayData}
    </div>
  )
}
