import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Button from './Button'

function App() {
    const [count, setCount] = useState(0)

    const handleButtonClick = () => {setCount((count) => count + 1)}

  return (
    <>
    <section id='center'>
      <img src={src/assets/image.png} className="img" alt="Hello Kitty" />
    </section>

    <section id='center'>
      <Button count={count} handleButtonClick={handleButtonClick}/>
      <Button count={count} handleButtonClick={handleButtonClick}/>
      </section>
      <p className='test'>Count is {count}</p>
    </>
  )
}
export default App
