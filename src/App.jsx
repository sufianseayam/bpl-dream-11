import { Suspense } from 'react';
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Players from './Components/Navbar/Players/Players';
import ErrorBoundary from './Components/ErrorBoundary';

const fetchPlayers=async()=>{
  const res=await fetch("/data.json")
  if (!res.ok) {
    throw new Error(`Failed to load player data: ${res.statusText}`);
  }
  return res.json();
}

const playersPromise=fetchPlayers();

function App() {
  return (
    <>
      <Navbar></Navbar>
      <ErrorBoundary>
        <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
          <Players playersPromise={playersPromise}></Players>
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
