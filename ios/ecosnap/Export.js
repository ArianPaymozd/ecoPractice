import { Button, Image, Text, TouchableOpacity, View, ScrollView } from "react-native";
import * as Print from 'expo-print';
import { useUniversalState } from "../Context";
import { shareAsync } from "expo-sharing";
import { WebView } from 'react-native-webview';
import { useGlobalState } from "./Context";
import { useRef, useState } from "react";
import Canvas, {Image as CanvasImage, Path2D, ImageData} from 'react-native-canvas';
 


const Export = () => {
    const {images, stationData} = useGlobalState()
    const {deviceHeight, deviceWidth, stationID} = useUniversalState()
    const [exports, setExports] = useState([])
    const canvasRef = useRef(null)

    const handleCheck = (date, dir, idx) => {
      if (exports.length >= 500) return
      let newExports = exports
      if (exports.some(item => item.dir === dir & item.date === date & item.stationID === stationData[idx].stationID)) {
        newExports = exports.filter(station => station.stationID !== stationData[idx].stationID || station.dir !== dir ||  station.date !== date)
      } else {
        newExports = [... newExports, {
          stationID: stationData[idx].stationID,
          stationName: stationData[idx].stationName,
          dir: dir,
          date: date,
          coords: stationData[idx].coordinates,
          data: stationData[idx].stationData
        }]
      }
      setExports(newExports)
    }
    const getDataURL = async (link) => {
        const canvas = canvasRef.current
        let imgElement = new CanvasImage(canvas, 300, 400)
        imgElement.crossOrigin = 'Anonymous';
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false
        // Draw the image
        let dataURL = ""
        imgElement.onload = async function () {
          canvas.width = 400;
          canvas.height = 300;
    
          await ctx.drawImage(imgElement, 0, 0, 400, 300);
          dataURL = await canvas.toDataURL();
          return dataURL
        };
        imgElement.src = link;
        const res = await imgElement.onload()
        return res
    };

    
    

    const print = async () => {    
        function removeDuplicates(arr) {
          const jsonObject = arr.map(JSON.stringify);
          const uniqueSet = new Set(jsonObject);
          const uniqueArray = Array.from(uniqueSet).map(JSON.parse);
      
          return uniqueArray
        }
      
        const createTable = (item, images, lastDate, idx) => {
          return (
           ` <table style={{border: "1px solid black"}}   id="mytable">
            <tbody>
              <tr>
                <td style="border: '1px solid black'" align="left" colspan="7">{projectName}</td>
                <td style="border: '1px solid black'" align="left" colspan="2">Station No. {idx}</td>
                <td style="border: '1px solid black'" align="left" colspan="3">Direction: {item.dir}</td>
              </tr>
              <tr>
                <td style="border: '1px solid black'" colspan="4" align="center"><img src={${item.map}}/></td>
                <td style="border: '1px solid black'" colspan="4"><img src=${images[0].image}/></td>
                <td style="border: '1px solid black'" colspan="4">{images.length > 1 ? <img src=${images[1].image} /> : ${lastDate + 1} PHOTO TO BE ADDED}</td>
              </tr>
              <tr>
                {/* <td colspan="4" align="center">{${item.stationName}} <br/> {(${item.coords[1].toFixed(6)}, ${item.coords[0].toFixed(6)})}</td> */}
                <td style="border: '1px solid black'" colspan="4" align="center">{${item.stationName}} <br/> {0.0000}</td>
                <td style="border: '1px solid black'" colspan="4">{Photo 1: ${images[0].date}. ${images[0].caption}}</td>
                <td style="border: '1px solid black'" colspan="4">{${images.length > 1 ? `Photo 2: ${images[1].date}. ${images[1].caption}` : `Placeholder for ${lastDate + 1} photo`}}</td>
              </tr>
              <tr>
                <td style="border: '1px solid black'" colspan="4" align="center">{${lastDate + (Math.abs(images.length  % 3) + 1)} PHOTO TO BE ADDED}</td>
                <td style="border: '1px solid black'" colspan="4">{${lastDate + (Math.abs(images.length % 3) + 2)} PHOTO TO BE ADDED}</td>
                <td style="border: '1px solid black'" colspan="4">{${lastDate + (Math.abs(images.length % 3) + 3)} PHOTO TO BE ADDED}</td>
              </tr>
              <tr>
                <td style="border: '1px solid black'" colspan="4" align="center">{Placeholder for ${lastDate + (Math.abs(images.length  % 3) + 1)} photo}</td>
                <td style="border: '1px solid black'" colspan="4" align="center">{Placeholder for ${lastDate + (Math.abs(images.length  % 3) + 2)} photo}</td>
                <td style="border: '1px solid black'" colspan="4" align="center">{Placeholder for ${lastDate + (Math.abs(images.length  % 3) + 3)} photo}</td>
              </tr>
            </tbody>
          </table>`
          )
        }
        const done = {}
        const tables = []
        for (const index in exports) {
          const item = exports[index]
          if (done[item.stationID]) {
            if (done[item.stationID][item.dir]) {
              continue
            } else {
              done[item.stationID][item.dir] = true
            }
          } else {
            done[item.stationID] = {[item.dir]: true}
          }
          let lastDate = 0
          let curImages = removeDuplicates(images.filter(image => image.stationID === item.stationID && image.dir === item.dir))
          for (const image of curImages) {
              const maxYear = parseInt(image.date.replace(/-/g, "").substr(0, 4))
              if (maxYear > lastDate) lastDate = maxYear
            //   const newImage = await getDataURL(`${image.image}&dontcache=${Date.now()}`)
            //   image.image = newImage
          }
          const stationNumber = stationData.filter(station => station.stationID === item.stationID)[0].stationNumber
          tables.push(createTable(item, curImages, lastDate, stationNumber === undefined ? 0 : stationNumber))
        }
        const html = tables[0]
        const { uri } = await Print.printToFileAsync( {html} );
        await shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
      };
    return (
        <View style={{height: deviceHeight, width: deviceWidth, paddingTop: "10%"}}>
            <Button title="Export" onPress={() => print()} />
            <ScrollView>  
              {
                  stationData.map((station, idx) => {
                      return images.map((image, imgIDX) => {
                      if (image.stationID === station.stationID) {
                          return (
                            <View key={idx + imgIDX} style={{borderColor: 'white', borderWidth: 1}}>
                              <TouchableOpacity onPress={() => handleCheck(image.date, image.dir, idx)}>
                                  <Image style={{width: '8em'}} source={{uri: image.image}} />
                                  <Text style={{color: 'white'}}>{image.date}</Text>
                                  <Text style={{color: 'white'}}>{image.dir}</Text>
                                  <Text style={{color: 'white'}}>{exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "Selected" : "Not Selected"}</Text>
                              </TouchableOpacity>
                            </View>
                          )
                      }
                      })
                  })
              }
            </ScrollView>  
            <Canvas ref={canvasRef} />
        </View>
    )
}

export default Export