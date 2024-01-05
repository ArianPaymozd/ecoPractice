export const gridArea = (rows, columns, [rowStart, colStart, rowEnd, colEnd]) => {
  const rowHeight = 100 / rows;
  const colWidth = 100 / columns;

  const rowOffset = rowHeight * (rowStart - 1);
  let colOffset = 0;

  for (let i = 0; i < colStart; i++) {
    if (i % 2 === 0) {
      colOffset += 4;
    } else {
      colOffset += 20;
    }
  }

  const rowSpan = (rowEnd - rowStart) * rowHeight;
  let colSpan = 0;
  for (let i = colStart; i < colEnd; i++) {
    if (i % 2 === 0) {
      colSpan += 4;
    } else {
      colSpan += 20;
    }
  }

  return {
    top: `${rowOffset}%`,
    left: `${colOffset}%`,
    width: `${colSpan}%`,
    height: `${rowSpan}%`,
    position: 'absolute',
  };
};
