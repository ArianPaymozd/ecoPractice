export const gridPosition = (start, end, leftGap = 0, topGap = 0, rows = 1) => {
    const rowHeight = 50
    const totalColumns = 10; // Assuming a 6-column grid for simplicity
    const style = {
        height: (rowHeight * rows),
        flexBasis: `${(100 * (end - start + 1)) / totalColumns}%`,
        flexGrow: 0,
        flexShrink: 0 
    }
    if (leftGap > 0) {
      style.marginLeft = `${(100 * (leftGap)) / totalColumns}%`
    }
    if (topGap > 0) {
      style.marginTop = rowHeight * topGap;
    }
    return style
  }
  