import {useState } from 'react';
function TextInputExample() {
    const [inputValue,setInputValue] = useState('');
    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };
    return(
        <div>
            <h2>Text Input Example</h2>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Type something....."
              />
            <p>You typed: {inputValue}</p>  
        </div>
    );
}
export default TextInputExample;