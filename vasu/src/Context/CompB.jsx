import React from 'react'
import CompC from './CompC.jsx'
function CompB() {
    return(
        <div className='box'>
            <h4>Component B</h4>
            <CompC/>
        </div>
    )
}
export default CompB;