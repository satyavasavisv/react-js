import React from 'react'
import CompB from './CompB.jsx'
import MessageContext from './Message Context.jsx'
function CompA() {
    const name ='Teja'
  return (
    <div className='box'>
        <h4>Component A</h4>
      <h1>Hi {name}</h1>
      <MessageContext.Provider value={ {Msg:name} } >
        <CompB/>
      </MessageContext.Provider>   
    </div>
  )  
}
export default CompA;