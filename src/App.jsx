import { Suspense,useState } from 'react';
import './App.css'
import Navbar from './Components/Navbar/Navbar.jsx'
import Players from './Components/Navbar/Players/Players.jsx';
import ErrorBoundary from './Components/ErrorBoundary.jsx';


const fetchPlayers=async()=>{
  const res=await fetch("/data.json")
  if (!res.ok) {
    throw new Error(`Failed to load player data: ${res.statusText}`);
  }
  return res.json();
}


const playersPromise=fetchPlayers();

function App() {
  const [coin,setCoin]= useState(5000000);
  return (
    <>
      <Navbar coin={coin}></Navbar>
      <ErrorBoundary>
        <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
          <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
