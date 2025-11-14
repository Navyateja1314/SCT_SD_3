import { useEffect, useState } from 'react';
import './App.css';
import Grid from './Components/Grid';
import Controls from './Components/Controls';
import { fetchPuzzle } from './Components/Fetch-puzzle';
import { solver } from './Components/Solver';

function App() {

   const [board, setBoard] = useState(
    Array(9).fill(0).map(()=> Array(9).fill(null))
   );
   const[puzzle, setPuzzle]= useState(
    Array(9).fill(0).map(()=> Array(9).fill(null))
   );
   const[solution, setSolution] = useState(
    Array(9).fill(0).map(()=> Array(9).fill(null))
   );
   const [status, setStatus] = useState('');
   const [greenCount, setGreenCount] = useState(0);
   const [error, setError] = useState('');
    const [selected, setSelected] = useState(null)

   useEffect(()=>{
    fetchPuzzle({
      setBoard,
      setError,
      setPuzzle,
      setSelected,
      setSolution,
      setStatus
    });
   }, [])

   const handleCheck = () => {
    const flatBoard = board.flat();
    const flatSolution = solution.flat();
      if (flatBoard.every((cell, i) => cell === flatSolution[i])){
         setStatus('Correct!');
         let count = 0;
         let totalCells = 81;
         const interval =setInterval(() =>{
         count++ ;
         setGreenCount(count);
         if(count === totalCells){ clearInterval(interval); }
         }, 30) 
   }
  }

   const handleReset = () => {
    setBoard(puzzle.map((row) => [...row]));
    setStatus('');
    setSelected(null);
    setGreenCount(0)
   };

   const handleNewPuzzle = () => {
    setGreenCount(0);
     fetchPuzzle({
      setBoard,
      setError,
      setPuzzle,
      setSelected,
      setSolution,
      setStatus
    })
   }

   const handleSolve = () => {
    const boardCopy = board.map(row => [...row]);
  const solved = solver(boardCopy);

  setBoard(solved);
  setStatus("Solved!");
  setGreenCount(81);
   }

   const handleInput = (rIndex, cIndex, value) => {
     if (value === "" || (value >=1 && value <= 9)){
       setBoard((prev) =>
         prev.map((row,r) =>
        row.map((cell,c) =>{
          if(r === rIndex && c === cIndex){
            return value ? parseInt(value): null;
          }
          return cell;
        }))
      )
     }
   }
   if (error){
    return <div className='errorPage'>{error}</div>
   }
  return(
     <div>
      <h1>Sudoku </h1>
       <Grid board={board} 
             puzzle={puzzle} 
             selected={selected}
             setSelected={setSelected}
             handleInput={handleInput}
             greenCount={greenCount}/>

        <Controls 
        handleCheck ={handleCheck}
        handleReset ={handleReset}
        handleNewPuzzle ={handleNewPuzzle}
        handleSolve ={handleSolve}
        />   

        {status && <div className="status">{status}</div>}  
     </div>
  )
}

export default App;
