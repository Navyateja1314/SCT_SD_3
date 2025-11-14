export const solver = (board) => {
  const findEmpty = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === null) return [r, c];
      }
    }
    return null;
  };

  const isValid = (num, row, col) => {
    
    for (let c = 0; c < 9; c++) {
      if (board[row][c] === num) return false;
    }

  
    for (let r = 0; r < 9; r++) {
      if (board[r][col] === num) return false;
    }

   
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;

    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        if (board[r][c] === num) return false;
      }
    }

    return true;
  };

  const solve = () => {
    const empty = findEmpty();
    if (!empty) return true; // Solved

    const [row, col] = empty;

    for (let num = 1; num <= 9; num++) {
      if (isValid(num, row, col)) {
        board[row][col] = num;

        if (solve()) return true;

        board[row][col] = null;
      }
    }

    return false;
  };

  solve();
  return board;
};
