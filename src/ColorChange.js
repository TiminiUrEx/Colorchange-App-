import {useState} from 'react';
import Button from './Components/Button'
import './colorchange.css'

function ColorChange() {

    const [color, setColor] = useState("Black");
    return(
      <div className='App-Container' style = {{backgroundColor: color}}>
        <div className='App-Box'>
          <h1>My Favourite color </h1>
          <h1>{color}</h1>
          <div className='btn'>
          <Button name='Blue' onClick={() => setColor("Blue")}/>
          <Button name='Red' onClick={() => setColor("Red")}/>
          <Button name='Green' onClick={() => setColor("Green")}/>
          <Button name='Wheat' onClick={() => setColor("Wheat")}/>
          </div>
          <Button name ='Reset' onClick={() => setColor("Black")}/>
        </div>
      </div>
    )
    
}

export default ColorChange;