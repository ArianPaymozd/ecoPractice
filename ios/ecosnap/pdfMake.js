import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { renderToString } from 'react-dom/server';

const exportPDF = (exports, images, projectName, stationData, preview) => {
  var doc = new jsPDF('landscape', 'pt', 'a4');

  var pageNumber = doc.internal.getNumberOfPages();

  function removeDuplicates(arr) {
    const jsonObject = arr.map(JSON.stringify);
    const uniqueSet = new Set(jsonObject);
    const uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    return uniqueArray;
  }

  const createTable = (item, images, lastDate, idx) => {
    return ` <table  id="mytable" style={{display: 'none'}}>
      <tbody>
        <tr>
          <td align="left" colspan="7">{projectName}</td>
          <td align="left" colspan="2">Station No. {idx}</td>
          <td align="left" colspan="3">Direction: {item.dir}</td>
        </tr>
        <tr>
          <td colspan="4" align="center"><img src={${item.map}}/></td>
          <td colspan="4"><img src={${images[0].images}}/></td>
          <td colspan="4">{images.length > 1 ? <img src={${images[1].image}} /> : ${
            lastDate + 1
          } PHOTO TO BE ADDED}</td>
        </tr>
        <tr>
          {/* <td colspan="4" align="center">{${item.stationName}} <br/> {(${item.coords[1].toFixed(
            6
          )}, ${item.coords[0].toFixed(6)})}</td> */}
          <td colspan="4" align="center">{${item.stationName}} <br/> {0.0000}</td>
          <td colspan="4">{Photo 1: ${images[0].date}. ${images[0].caption}}</td>
          <td colspan="4">{${
            images.length > 1 ?
              `Photo 2: ${images[1].date}. ${images[1].caption}`
            : `Placeholder for ${lastDate + 1} photo`
          }}</td>
        </tr>
        <tr>
          <td colspan="4" align="center">{${lastDate + (Math.abs(images.length % 3) + 1)} PHOTO TO BE ADDED}</td>
          <td colspan="4">{${lastDate + (Math.abs(images.length % 3) + 2)} PHOTO TO BE ADDED}</td>
          <td colspan="4">{${lastDate + (Math.abs(images.length % 3) + 3)} PHOTO TO BE ADDED}</td>
        </tr>
        <tr>
          <td colspan="4" align="center">{Placeholder for ${lastDate + (Math.abs(images.length % 3) + 1)} photo}</td>
          <td colspan="4" align="center">{Placeholder for ${lastDate + (Math.abs(images.length % 3) + 2)} photo}</td>
          <td colspan="4" align="center">{Placeholder for ${lastDate + (Math.abs(images.length % 3) + 3)} photo}</td>
        </tr>
      </tbody>
    </table>`;
  };
  const done = {};
  for (const index in exports) {
    const item = exports[index];
    if (done[item.stationID]) {
      if (done[item.stationID][item.dir]) {
        continue;
      } else {
        done[item.stationID][item.dir] = true;
      }
    } else {
      done[item.stationID] = { [item.dir]: true };
    }
    let lastDate = 0;
    let curImages = removeDuplicates(
      images.filter((image) => image.stationID === item.stationID && image.dir === item.dir)
    );
    for (const image of curImages) {
      const maxYear = parseInt(image.date.replace(/-/g, '').substr(0, 4));
      if (maxYear > lastDate) lastDate = maxYear;
    }
    const tables = [];
    const stationNumber = stationData.filter((station) => station.stationID === item.stationID)[0].stationNumber;
    tables.push(createTable(item, curImages, lastDate, stationNumber === undefined ? 0 : stationNumber));
    const node = document.getElementById('export');
    node.innerHTML = renderToString(tables[0]);
    autoTable(doc, {
      pageBreak: 'after',
      theme: 'grid',
      html: `#mytable`,
      styles: {
        valign: 'center',
        halign: 'center',
        minCellHeight: 250 * 0.75,
        fontSize: 12,
        cellPadding: { top: 0, right: 5, bottom: 12, left: 5 },
      },
      alternateRowStyles: {
        minCellHeight: 40,
        valign: 'center',
      },
      columnStyles: {
        0: { cellWidth: 56.25 },
        1: { cellWidth: 56.25 },
        2: { cellWidth: 56.25 },
        3: { cellWidth: 56.25 },
        4: { cellWidth: 56.25 },
        5: { cellWidth: 56.25 },
        6: { cellWidth: 56.25 },
        7: { cellWidth: 56.25 },
        8: { cellWidth: 56.25 },
        9: { cellWidth: 56.25 },
        10: { cellWidth: 56.25 },
        11: { cellWidth: 56.25 },
      },
      didDrawCell: function (data) {
        data.cell.styles.valign = 'center'; // yellow

        if (data.column.index === 0 && data.cell.section === 'body' && data.row.index === 1) {
          doc.addImage(item.map, data.cell.x, data.cell.y, data.cell.width, data.cell.height);
        }
        if (data.column.index === 4 && data.cell.section === 'body' && data.row.index === 1) {
          doc.addImage(curImages[0].image, data.cell.x, data.cell.y, data.cell.width, data.cell.height);
        }
        if (data.column.index === 8 && data.cell.section === 'body' && data.row.index === 1 && curImages.length > 1) {
          doc.addImage(curImages[1].image, data.cell.x, data.cell.y, data.cell.width, data.cell.height);
        }
      },
      didParseCell: function (data) {
        if (data.row.index === 0 && data.column.index === 0) {
          data.cell.styles.halign = 'left';
        }
        if (data.row.index === 0 && (data.column.index === 7 || data.column.index === 8)) {
          data.cell.styles.lineWidth = { left: 0, top: 1, right: 1, bottom: 0 };
          data.cell.styles.halign = 'right';
        }
        if (data.row.index === 0 && data.column.index === 0) {
          data.cell.styles.lineWidth = { left: 1, top: 1, right: 0, bottom: 0 };
          data.cell.styles.fontStyle = 'bold';
        }
        if (data.row.index === 2 && data.column.index === 0) {
          data.cell.styles.lineWidth = { left: 1, top: 1, right: 0, bottom: 0 };
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.cellPadding = { top: 0, right: 5, bottom: 24, left: 5 };
        }
      },
    });
    if (index < exports.length - 1) doc.addPage();
  }
  return doc.output('blob');
};

export default exportPDF;
