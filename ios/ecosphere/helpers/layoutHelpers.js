export const gridArea = (rows, columns, [rowStart, colStart, rowEnd, colEnd]) => {
  const rowHeight = 100 / rows;
  const colWidth = 100 / columns;

  const rowOffset = rowHeight * (rowStart - 1);
  const colOffset = colWidth * (colStart - 1);

  const rowSpan = (rowEnd - rowStart + 1) * rowHeight;
  const colSpan = (colEnd - colStart + 1) * colWidth;

  return {
    top: `${rowOffset}%`,
    left: `${colOffset}%`,
    width: `${colSpan}%`,
    height: `${rowSpan}%`,
    position: 'absolute'
  };
}