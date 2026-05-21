
import './App.css'
import Titulo from './components/Titulo'
import Buton from './components/Buton'
import Profile from './components/Profile'
import MisDatos from './components/MisDatos'
import { useState } from "react";
import { PerfilProvider } from './context/PerfilContext'
import BotonRollPersonaje from './components/BotonRollPersonaje'

function App() {

    const logueado = true;

    const [count, setCount] = useState(0);

    function handleClick(){
        console.log("Hiciste click");
        setCount(count+1);
    }

  return (
    <>
      <PerfilProvider>
      <Titulo/>
      <Profile />
      <Buton count={count} onClick={handleClick} />
      <Buton count={count} onClick={handleClick} />
      <br/>
      <BotonRollPersonaje></BotonRollPersonaje>
      <div>
        {logueado ? <MisDatos />:<p>No estoy logueado</p>}
      </div>
      </PerfilProvider>
    </>
  )
}

export default App
