import classNames from 'classnames';

const Grid = ({board, puzzle, handleInput ,  selected, setSelected, greenCount}) => {

 return(
    <div className ="container">
        <table className="table">
          <tbody>
            {board.map((row, rIndex)=> {
               return(
                  <tr key={rIndex}>
                    {row.map((cell,cIndex) =>{
                       const isPrefilled = puzzle[rIndex][cIndex] !== null;
                       const cellIndex = rIndex*9 + cIndex ;
                       const tdClass = classNames('cell', {
                        'same-row': selected && rIndex === selected[0],
                        'same-col': selected && cIndex === selected[1],
                        'same-box':
                          selected &&
                          Math.floor(rIndex / 3) === Math.floor(selected[0] / 3) &&
                          Math.floor(cIndex / 3) === Math.floor(selected[1] / 3),
                          'selected':
                          selected &&
                          rIndex === selected[0] &&
                          cIndex === selected[1],
                          'green': cellIndex < greenCount
                        });


                       return(
                        <td key={cIndex} className={tdClass}>

                          <input
                           type="text"
                           maxLength={1}
                           value={cell === null ? '': cell}
                           readOnly={isPrefilled}
                           onFocus={()=> setSelected([rIndex, cIndex])}
                           onChange={(e)=>{
                            handleInput(rIndex, cIndex, e.target.value);
                           }}
                           onClick= {()=>setSelected([rIndex, cIndex])}
                          />
                        </td>
                       )
                    })}

                  </tr>
               )
             }
            )}
          </tbody>
        </table>
    </div>
 )
}
export default Grid;