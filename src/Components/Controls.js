const Controls = ({ handleCheck, handleReset, handleNewPuzzle, handleSolve }) =>{
 return (
  <div className="buttons">
    <button onClick={handleCheck}>Check</button>
    <button onClick={handleReset}>Reset</button>
     <button onClick={handleNewPuzzle}>NewPuzzle</button>
    <button onClick={handleSolve}>Solve</button>
  </div>
 )   
};

export default Controls;