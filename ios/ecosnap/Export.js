import {
  Button,
  Image,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  StyleSheet,
  Touchable,
  Pressable,
  FlatList
} from 'react-native';
import * as Print from 'expo-print';
import { useUniversalState } from '../Context';
import { shareAsync } from 'expo-sharing';
import { WebView } from 'react-native-webview';
import { useGlobalState } from './Context';
import { gridArea } from '../layoutHelpers';
import { useRef, useState, useEffect } from 'react';
import Canvas, { Image as CanvasImage, Path2D, ImageData } from 'react-native-canvas';
import CalendarPicker from 'react-native-calendar-picker';
import MapView, { Marker } from 'react-native-maps';
import { manipulateAsync } from 'expo-image-manipulator';

import EcoLeave from './assets/icons/EcoLeave.svg';
import EcoFilter from './assets/icons/EcoFilter.svg';
import EcoDownload from './assets/icons/EcoDownload.svg';
import EcoPreview from './assets/icons/EcoPreview.svg';
import EcoBackArrow from './assets/icons/EcoBackArrow.svg';
import EcoDownArrow from './assets/icons/EcoDownArrow.svg';
import EcoExportDelete from './assets/icons/EcoExportDelete.svg';


import Pdf from 'react-native-pdf';
import { LinearGradient } from 'expo-linear-gradient';
import ImageLoader from '../ImageLoader';

const Export = () => {
  const { images, stationData, setShowMainNav, setLeaving } = useGlobalState();
  const { deviceHeight, deviceWidth, stationID, projectName, logo, projectClient, getPixelsFromRow, getRowFromPixels } =
    useUniversalState();
  const [exports, setExports] = useState([]);
  const [pdfUri, setPdfUri] = useState('');
  const canvasRef = useRef(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterSize, setFilterSize] = useState([400, 0, 844, 9]);
  const [filterState, setFilterState] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDirs, setSelectedDirs] = useState([]);
  const [selectedStations, setSelectedStations] = useState([]);
  const [filteredImages, setFilteredImages] = useState((images));
  const [originaFilters, setOriginalFilters] = useState(null);
  const [renderMap, setRenderMap] = useState(false);
  const [curMapCoord, setCurMapCoord] = useState(null);
  const [exportState, setExportState] = useState(false);
  const [showExportPopup, setShowExportPopup] = useState(false);
  const [filterTotalState, setFilterTotalState] = useState(0);
  const mapRef = useRef(null);

  useEffect(() => {
    let filterTotal = 0;

    if (Array.isArray(selectedDirs)) {
      filterTotal += selectedDirs.length;
    }

    if (Array.isArray(selectedStations)) {
      filterTotal += selectedStations.length;
    }

    if (selectedDate !== null && selectedDate !== undefined && selectedDate !== '') {
      filterTotal += 1;
    }

    setFilterTotalState(filterTotal);
  }, [selectedDate, selectedDirs, selectedStations]);

  const handleCheck = async (date, dir, idx) => {
    if (exports.length >= 500) return;
    let newExports = exports;
    if (
      exports.some((item) => item.dir === dir && item.date === date && item.stationID === stationData[idx].stationID)
    ) {
      newExports = exports.filter(
        (station) => station.stationID !== stationData[idx].stationID || station.dir !== dir || station.date !== date
      );
    } else {
      newExports = [
        ...newExports,
        {
          stationID: stationData[idx].stationID,
          stationName: stationData[idx].stationName,
          dir: dir,
          date: date,
          coords: stationData[idx].coordinates,
          data: stationData[idx].stationData,
        },
      ];
    }
    setExports(newExports);
  };

  const handleCheckAll = () => {
    let newExports = [];
    for (const image of filteredImages) {
      const idx = stationData.findIndex((station) => station.stationID === image.stationID);

      if (exports.length === filteredImages.length) {
        newExports = [];
      } else {
        newExports = [
          ...newExports,
          {
            stationID: stationData[idx].stationID,
            stationName: stationData[idx].stationName,
            dir: image.dir,
            date: image.date,
            coords: stationData[idx].coordinates,
            data: stationData[idx].stationData,
          },
        ];
      }
    }
    setExports(newExports);
    console.log(exports);
  };

  const getDataURL = async (link) => {
    const canvas = canvasRef.current;
    let imgElement = new CanvasImage(canvas, 300, 400);
    imgElement.crossOrigin = 'Anonymous';
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    // Draw the image
    let dataURL = '';
    imgElement.onload = async function () {
      canvas.width = 400;
      canvas.height = 300;

      await ctx.drawImage(imgElement, 0, 0, 400, 300);
      dataURL = await canvas.toDataURL();
      return dataURL;
    };
    imgElement.src = link;
    const res = await imgElement.onload();
    return res;
  };


  const print = async (preview = false) => {
    setRenderMap(true);
    const projectNameFontSize = '2.8vh';
    const stationNumberFontSize = '1.8vh';
    const directionFontSize = '2.1vh';
    const stationNameFontSize = '2.5vh';
    const photoNameFontSize = '1.8vh';
    const clientNameFontSize = '2.1vh';
    const coordinateFontSize = '1.63vh';
    const captionFontSize = '1.26vh';
    const createTable = async (item, images, lastDate, idx, continuationNum, continuationMax) => {
      const mapImage = await manipulateAsync(item.map, [], { base64: true });
      return `
      <html>
        <head>
          <link href='https://fonts.googleapis.com/css?family=Poppins' rel='stylesheet'>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
          <style>
            .page {
              width: 87%;
              height: 93.9%;
              display: flex;
              flex-direction: row;
              flex-wrap: wrap;
              justify-content: space-between;
              margin: auto;
              padding: 3.5vh 6.5vw 2.6vh 6.5vw;
            }

            .projectInfo {
              width: ${(5 / 6) * 93}%;
              width: 84.5%;
              height: 7.2%;
              margin: 0;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: flex-sart;
            }

            .projectName {
              width: 100%;
              height: 50%;
              margin: 0;
              font-family: 'Poppins';
              font-size: ${projectNameFontSize};
              font-weight: 600;
              display: flex;
              align-items: flex-end;
            }

            .stationNumber {
              width: 100%;
              height: 50%;
              margin: 0;
              font-family: 'Poppins';
              font-size: ${stationNumberFontSize};
              font-weight: 500;
              display: flex;
              align-items: flex-end;
            }

            .direction {
              width: ${(1 / 6) * 93}%;
              width: 15.4%;
              height: 7.2%;
              margin: 0;
              display: flex;
              justify-content: flex-start;
              align-items: flex-end;,
              font-family: 'Poppins' !important;
              font-size: ${directionFontSize};
            }

            .directionValue {
              font-weight: 600;
            }

            .pageBreak {
              width: 100%;
              height: 1px;
              background-color: #BBBBBB;
              margin-top: 9px;
              margin-bottom: 16px;
            }

            .photoName {
              width: 30.3%;
              height: 4.4%;
              margin: 0;
              display: flex;
              align-items: center;
              font-family: 'Poppins';
              font-size: ${photoNameFontSize};
              font-weight: 600;
            }

            .stationName {
              font-family: 'Poppins';
              font-size: ${stationNameFontSize};
              font-weight: 600;
            }

            .stationNameText {
              width: 100%;
              text-overflow: ellipsis;
              overflow: hidden;
            }

            img {
              width: 30.3%;
              height: 22%;
              margin: 0;
              margin-bottom: 1.5vh;
            }

            .map-image-div {
              position: relative;
              overflow: hidden;
              width: 30.3%;
              height: 22%;
              margin: 0;
              margin-bottom: 1.5vh;
            }

            .map-image {  
              position: absolute;
              left: 1;
              top: -42;
              height: 230px;
              width: 100%;
            }

            .photoText {
              width: 30.3%;
              height: 22%;
              display: flex;
              justify-content: center;
              align-items: center;
              margin: 0;
              margin-bottom: 1.5vh;
            }

            .photoCaption {
              width: 30.3%;
              height: 8%;
              margin: 0;
              font-family: 'Poppins';
              font-size: ${captionFontSize};
              font-weight: 400;
              margin-bottom: 4.97%;
            }

            .map-description {
              font-family: 'Poppins';
              font-size: ${coordinateFontSize};
              font-weight: 500;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
            }

            .project-client {
              font-family: 'Poppins';
              font-size: ${clientNameFontSize};
              font-weight: 400;
            }

            .client-name {
              font-weight: 600;
            }

            .photo-date {
              font-weight: 700;
            }


            .orgLogo {
              width: 30.3%;
              height: 5.6%;
              margin: 0
            }

            .pageNumber {
              width: 30.3%;
              height: 5.6%;
              margin: 0;
              font-family: 'Poppins' !important;
              display: flex;
              justify-content: center;
              align-items: center;
            }

            .ecoLogo {
              width: 30.3%;
              height: 5.6%;
              margin: 0
            }


          </style>
        </head>
        <body>
          <div class='page'>
            <div class='projectInfo'>
              <p class='projectName'>${projectName}</p>
              <p class='stationNumber'>Station No. ${
                stationData.filter((station) => station.stationID === item.stationID)[0].stationNumber
              }</p>
            </div>
            <div class='direction'>
              Direction: <b class="directionValue">${item.dir}</b> (${continuationNum} of ${continuationMax})
            </div>

            <div class='pageBreak'></div>

            <div class='photoName stationName'>
            <span class='stationNameText'>${item.stationName}</span>
            </div>
            <div class='photoName'>
              Photo ${1 + (continuationNum - 1) * 5}
            </div>
            <div class='photoName'>
              Photo ${2 + (continuationNum - 1) * 5}
            </div>
            <div class='map-image-div'>
              <img class='map-image' src="data:image/png;base64,${mapImage.base64}" />
            </div>
            <img src="${images[0].image}"/>
            ${
              images.length > 1 ?
                `<img src="${images[1].image}"/>`
              : `<div class='photoText'>
                <svg width="100%" height="100%" viewBox="0 0 216 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100%" height="100%" fill="#CCCCCC" fill-opacity="0.3"/>
                  <path d="M123.535 48H92.4145C91.6333 48 91 48.6333 91 49.4145V74.8764C91 75.6577 91.6333 76.291 92.4145 76.291H123.535C124.316 76.291 124.949 75.6577 124.949 74.8764V49.4145C124.949 48.6333 124.316 48 123.535 48Z" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M112.926 59.3164C114.097 59.3164 115.047 58.3664 115.047 57.1946C115.047 56.0227 114.097 55.0728 112.926 55.0728C111.754 55.0728 110.804 56.0227 110.804 57.1946C110.804 58.3664 111.754 59.3164 112.926 59.3164Z" fill="#C4C4C4"/>
                  <path d="M111.39 68.511L115.932 63.9738C116.197 63.7087 116.557 63.5598 116.932 63.5598C117.307 63.5598 117.667 63.7087 117.932 63.9738L124.95 70.997" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M91 69.3404L100.608 59.7303C100.74 59.5988 100.896 59.4944 101.067 59.4233C101.239 59.3521 101.423 59.3154 101.609 59.3154C101.795 59.3154 101.979 59.3521 102.151 59.4233C102.323 59.4944 102.479 59.5988 102.61 59.7303L119.169 76.2911" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>`
            }
            <div class='photoCaption map-description'>
              <div class='project-client'>
                Client: <b class="client-name">${projectClient}</b>
              </div>
              (${item.coords[1].toFixed(6)}, ${item.coords[0].toFixed(6)})
            </div>
            <div class='photoCaption'>
              <b class='photo-date'>${images[0].date}:</b> ${images[0].caption ? images[0].caption : ''}
            </div>
            <div class='photoCaption'>${
              images.length > 1 ?
                `<b class='photo-date'>${images[1].date}:</b> ${images[1].caption ? images[1].caption : ''}`
              : `<b class='photo-date'>[DATE]</b> - Description`
            }
            </div>
            <div class='photoName'>
              Photo ${3 + (continuationNum - 1) * 5}
            </div>
            <div class='photoName'>
              Photo ${4 + (continuationNum - 1) * 5}
            </div>
            <div class='photoName'>
              Photo ${5 + (continuationNum - 1) * 5}
            </div>
            ${
              images.length >= 3 ?
                ` <img src="${images[2].image}"/>`
              : `<div class='photoText'>
                  <svg width="100%" height="100%" viewBox="0 0 216 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100%" height="100%" fill="#CCCCCC" fill-opacity="0.3"/>
                    <path d="M123.535 48H92.4145C91.6333 48 91 48.6333 91 49.4145V74.8764C91 75.6577 91.6333 76.291 92.4145 76.291H123.535C124.316 76.291 124.949 75.6577 124.949 74.8764V49.4145C124.949 48.6333 124.316 48 123.535 48Z" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M112.926 59.3164C114.097 59.3164 115.047 58.3664 115.047 57.1946C115.047 56.0227 114.097 55.0728 112.926 55.0728C111.754 55.0728 110.804 56.0227 110.804 57.1946C110.804 58.3664 111.754 59.3164 112.926 59.3164Z" fill="#C4C4C4"/>
                    <path d="M111.39 68.511L115.932 63.9738C116.197 63.7087 116.557 63.5598 116.932 63.5598C117.307 63.5598 117.667 63.7087 117.932 63.9738L124.95 70.997" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M91 69.3404L100.608 59.7303C100.74 59.5988 100.896 59.4944 101.067 59.4233C101.239 59.3521 101.423 59.3154 101.609 59.3154C101.795 59.3154 101.979 59.3521 102.151 59.4233C102.323 59.4944 102.479 59.5988 102.61 59.7303L119.169 76.2911" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>`
            }
            ${
              images.length >= 4 ?
                ` <img src="${images[3].image}"/>`
              : `<div class='photoText'>
                  <svg width="100%" height="100%" viewBox="0 0 216 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100%" height="100%" fill="#CCCCCC" fill-opacity="0.3"/>
                    <path d="M123.535 48H92.4145C91.6333 48 91 48.6333 91 49.4145V74.8764C91 75.6577 91.6333 76.291 92.4145 76.291H123.535C124.316 76.291 124.949 75.6577 124.949 74.8764V49.4145C124.949 48.6333 124.316 48 123.535 48Z" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M112.926 59.3164C114.097 59.3164 115.047 58.3664 115.047 57.1946C115.047 56.0227 114.097 55.0728 112.926 55.0728C111.754 55.0728 110.804 56.0227 110.804 57.1946C110.804 58.3664 111.754 59.3164 112.926 59.3164Z" fill="#C4C4C4"/>
                    <path d="M111.39 68.511L115.932 63.9738C116.197 63.7087 116.557 63.5598 116.932 63.5598C117.307 63.5598 117.667 63.7087 117.932 63.9738L124.95 70.997" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M91 69.3404L100.608 59.7303C100.74 59.5988 100.896 59.4944 101.067 59.4233C101.239 59.3521 101.423 59.3154 101.609 59.3154C101.795 59.3154 101.979 59.3521 102.151 59.4233C102.323 59.4944 102.479 59.5988 102.61 59.7303L119.169 76.2911" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>`
            }
            ${
              images.length >= 5 ?
                ` <img src="${images[4].image}"/>`
              : `<div class='photoText'>
                  <svg width="100%" height="100%" viewBox="0 0 216 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100%" height="100%" fill="#CCCCCC" fill-opacity="0.3"/>
                    <path d="M123.535 48H92.4145C91.6333 48 91 48.6333 91 49.4145V74.8764C91 75.6577 91.6333 76.291 92.4145 76.291H123.535C124.316 76.291 124.949 75.6577 124.949 74.8764V49.4145C124.949 48.6333 124.316 48 123.535 48Z" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M112.926 59.3164C114.097 59.3164 115.047 58.3664 115.047 57.1946C115.047 56.0227 114.097 55.0728 112.926 55.0728C111.754 55.0728 110.804 56.0227 110.804 57.1946C110.804 58.3664 111.754 59.3164 112.926 59.3164Z" fill="#C4C4C4"/>
                    <path d="M111.39 68.511L115.932 63.9738C116.197 63.7087 116.557 63.5598 116.932 63.5598C117.307 63.5598 117.667 63.7087 117.932 63.9738L124.95 70.997" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M91 69.3404L100.608 59.7303C100.74 59.5988 100.896 59.4944 101.067 59.4233C101.239 59.3521 101.423 59.3154 101.609 59.3154C101.795 59.3154 101.979 59.3521 102.151 59.4233C102.323 59.4944 102.479 59.5988 102.61 59.7303L119.169 76.2911" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>`
            }
            <div class='photoCaption'>
              ${
                images.length >= 3 ?
                  `<b class='photo-date'>${images[2].date}:</b> ${images[2].caption ? images[2].caption : ''}`
                : `<b class='photo-date'>[DATE]</b> - Description`
              }
            </div>
            <div class='photoCaption'>
              ${
                images.length >= 4 ?
                  `<b class='photo-date'>${images[3].date}:</b> ${images[3].caption ? images[3].caption : ''}`
                : `<b class='photo-date'>[DATE]</b> - Description`
              }
            </div>
            <div class='photoCaption'>
              ${
                images.length >= 5 ?
                  `<b class='photo-date'>${images[4].date}:</b> ${images[4].caption ? images[4].caption : ''}`
                : `<b class='photo-date'>[DATE]</b> - Description`
              }
            </div>
            ${
              logo && logo.length ?
                `<img class='orgLogo' src="${logo}">`
              : `
            <div class='orgLogo'>
            </div>`
            }
            <div class='pageNumber'>
              Page No. ${idx}
            </div>
            <div class='ecoLogo'>
              <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4983.91 716.88">
                <defs>
                  <style>
                    .cls-1 {
                      fill: #8c8c8c;
                    }
              
                    .cls-2 {
                      fill: #93ddff;
                    }
              
                    .cls-3 {
                      fill: #98c93c;
                    }
                  </style>
                </defs>
                <g>
                  <path class="cls-1" d="M2871.48.39c1.82-.94,5.43-.22,4.83,2.47q.06,227,0,454c.24,16.46,3.63,33.56,13.56,47.06A43.34,43.34,0,0,0,2921,522c4.35.61,9.05-.33,13.16,1.67,3.33,1.73,4.63,5.64,4.65,9.2.07,7,0,14,0,21,0,3.82-1,8.33-4.8,10.12s-8.07,1.14-12.07,1.24H2726c-3.46,0-7.43-.78-9.33-4-2.43-4-1.43-8.93-1.62-13.36.21-6.31-.51-12.68.44-18.93.9-4.33,5.32-6.65,9.48-6.6,11.58.07,23.57-3.36,32.22-11.34,10.9-9.84,16.51-24.26,18.59-38.54,1.55-11.46.74-23,.95-34.56v-244c0-14.44-.09-29-3.06-43.22-2-9.17-4.18-18.73-10-26.33-6.67-9-17.79-13.61-28.71-14.64-3.8-.23-8.05-2.63-8.1-6.86-.27-8.34,0-16.68-.12-25,.05-2.48-.07-5.52,2.11-7.21s4.78-2.51,7.34-3.41c41.74-13.93,82.43-31.77,119.27-56C2860.87,7.82,2865.91,3.7,2871.48.39Z"/>
                  <path class="cls-1" d="M1481.23,44a12.1,12.1,0,0,1,11.85-8.39c26.63-.1,53.27,0,79.91,0,3.77,0,7.69-.28,11.31,1.06a11.14,11.14,0,0,1,6.2,6.64q68,175.88,136.08,351.72c10.84,28.22,22,56.32,32.61,84.62,3.41,8.56,7,17.12,12.38,24.68,3.58,6.93,10,11.68,16.68,15.43,5,2.61,10.74,2.4,16.2,2.85a8.66,8.66,0,0,1,7.8,8.35c.2,7.33,0,14.66.1,22,0,2.91.06,6.11-1.73,8.59-2,3.16-6.17,3.7-9.6,3.72q-107.51,0-215,0c-3.08-.07-6.48-.35-8.76-2.64-2.53-2.51-2.79-6.31-2.85-9.66,0-6.34,0-12.69,0-19,.11-3.06.45-6.51,2.8-8.74,2.44-2.67,6.36-2.78,9.73-2.85a56.2,56.2,0,0,0,44.81-22.42c8.44-11.53,9.87-27.13,5.61-40.54-7.56-20.87-15.5-41.62-23.2-62.44-64.26.06-128.52-.12-192.77.09-6.93,20.08-14.25,40-21.24,60.07-4.31,12.57-3.78,27.07,3,38.66,9.82,16.34,28.67,26.74,47.71,26.59,3.38,0,7.23.42,9.61,3.13s2.37,6.21,2.33,9.47c-.1,7,.07,14.05-.07,21.07,0,3.41-1.93,7-5.21,8.24-3.72,1.41-7.77.94-11.64,1H1277c-3.27-.07-7-.55-9.16-3.24-2.34-2.8-2.22-6.68-2.2-10.11.13-6.94-.18-13.89.13-20.82a8.9,8.9,0,0,1,8.28-8.54c6.1-.41,12.7,0,18.11-3.43,5.23-3.7,11.45-6.65,14.53-12.61,7-9.91,11.16-21.36,15.64-32.54Q1401.86,259,1481.23,44Zm34.45,84.59q-36.43,102.71-72.63,205.48,74.27,0,148.54,0-28.06-76.36-56.23-152.7C1528.73,163.82,1522.65,146,1515.68,128.6Z"/>
                  <path class="cls-1" d="M3750.54,43.65a40.63,40.63,0,0,1,26.92,2.93,70.68,70.68,0,0,1,20,14.8c7.69,7.56,14.48,16.73,16.68,27.49,1.78,8.24-.06,16.94-3.93,24.32-4.34,8.55-11.11,15.52-18.16,21.87-7.36,6.29-16,11.54-25.67,13.15-15.91,2.92-31.31-5.53-42.25-16.46-8-7.66-15.13-16.91-17.71-27.89a36.78,36.78,0,0,1,2.86-24.66c3.91-8.55,10.36-15.61,17.23-21.91741.45,45.88,3750.54,43.65Z"/>
                  <path class="cls-1" d="M3514.84,95.69c2.38-2.3,5.09-4.74,8.74-3.63q.06,59.92,0,119.84H3611c4,.2,8.26-.61,12.15.79,4.42,1.68,5.74,6.9,5.71,11.18q0,16,0,32.06c0,4.12-.89,8.85-4.74,11.1-3.43,1.72-7.39,1.44-11.07,1.48q-44.6,0-89.19,0V433.92c.11,12.67-.26,25.35.26,38,.77,11.1,2.53,23.1,10.15,31.75,6.29,7.23,16.71,8.73,25.73,7.08,14-2.54,26.94-9,39.39-15.68,3.45-1.76,6.53-4.72,10.64-4.81,4.39-.1,7.56,3.57,9.64,7,3.78,6.17,7.92,12.14,11.52,18.44,2.34,4.48.24,9.88-3.92,12.41-14.08,9.15-28.09,18.53-43.2,26-22.44,11.13-46.9,19-72.08,19.89-19.67,1.14-40.53-3.3-55.86-16.28-11.54-9-19.3-22.06-23.81-35.86-8-23.09-8.32-47.83-8.1-72-.07-43.66.12-87.33-.1-131-.93-12.17-.73-24.87-5.81-36.24-3-6.8-6-14.23-12.36-18.56a56.44,56.44,0,0,0-22.82-8.85c-4.5-.79-9.1-.29-13.55-1a8.56,8.56,0,0,1-6.79-7.79c-.73-6.8-.19-13.66-.36-20.48.08-3.79-.1-8.1,2.56-11.17,2.28-2.5,5.86-3,9.11-2.86,16.7,0,33.41,0,50.12,0q0-23,0-46c0-3.76.51-7.81,2.93-10.85,1.88-2.57,4.89-3.86,7.62-5.37A510,510,0,0,0,3514.84,95.69Z"/>
                  <path class="cls-1" d="M1991,191c1.41-1.23,3.28-1.09,5.07-1.1-3.52,30.91-8.24,61.69-12.09,92.57,15.87-24.82,35.47-48.17,61.09-63.36a116.41,116.41,0,0,1,52-16.29c30.3-1.64,62.34,3.68,87.4,21.76,19.81,14.48,30.44,38,36.26,61.18,7,28.17,5,57.39,5.28,86.13v64c.1,14.33-.76,28.88,2.56,43,2.84,12.42,8.6,24.64,18.36,33.12,7.72,6.71,18,10.09,28.13,10.3,4,.15,8.25-.48,11.95,1.4,3.35,1.68,4.65,5.71,4.6,9.25q0,11,0,22c0,3.45-1.29,7.34-4.61,8.93-4,2-8.67,1.2-13,1.36H2098c-5.17-.31-10.87,1-15.55-1.72-4.43-3-4-9-4-13.61.36-7-.77-14.18.73-21.08,1.21-5.22,7.13-6.78,11.83-6.5a27.53,27.53,0,0,0,22.43-10.94c6.08-8,9.13-17.81,11-27.54,2.85-14.82,1.81-30,2-44.95q0-54.47,0-108.94a155.8,155.8,0,0,0-2-25.52c-1.16-7.95-4.49-15.41-8.68-22.2a26.54,26.54,0,0,0-9.08-9c-13.27-7.89-29.55-9.5-44.52-6.58-16.2,3.13-30.84,11.65-43.5,22-11.7,9.47-21.85,21.23-27.92,35.11-1.11,2.25-.66,4.81-.73,7.22q.06,55,0,109.91c-.09,14.76-.61,29.85,4,44.07,4.35,13.88,13.11,27.4,26.83,33.44a49.2,49.2,0,0,0,21.16,4c3.93-.09,8.85.84,10.57,4.91,2.08,5.28.91,11.11,1.21,16.65-.31,5.51.91,11.38-1.31,16.62-1.85,3.93-6.57,4.82-10.48,4.74q-99,0-198,0c-4.1-.14-8.43.53-12.28-1.13-3.17-1.34-4.76-4.92-4.72-8.19-.08-7.69,0-15.37,0-23-.11-2.93.5-6.17,2.9-8.12,2.95-2.78,7.34-2.39,11.1-2.46,12.1,0,24.34-4.83,32.4-14,11.56-12.83,16.09-30.5,16.78-47.41q0-44.5,0-89c.34-20.95-.25-42.44-7.7-62.29a37,37,0,0,0-12.65-16.5c-6.08-4.45-13.52-6.66-20.94-7.42-3.33-.28-7.18-1.66-8.25-5.16-.88-3.8-.34-7.75-.46-11.6.12-6.05-.29-12.11.22-18.13.37-4.32,4.46-7.08,8.46-7.65A420.78,420.78,0,0,0,1901,231.47a397,397,0,0,0,54-20.54C1967.5,205.21,1979.8,199,1991,191Z"/>
                  <path class="cls-1" d="M3806.13,190.12A9.11,9.11,0,0,1,3810,190c1.4.78.81,2.55,1,3.87q-.11,121.05,0,242.09c.12,15.35-1,31,3.06,46,3.42,13,10,26,21.41,33.59A42.89,42.89,0,0,0,3860,522.3c3.37,0,7.32.13,9.82,2.79s2.5,6.45,2.54,9.83c-.13,7,.09,13.92-.09,20.88-.1,4.16-3.42,7.63-7.28,8.74-3.62,1-7.37.64-11,.69q-95.46,0-190.9,0c-5.2.13-10.87-3.15-11.55-8.64-.29-6.24,0-12.49-.1-18.73,0-4-.6-8.3,1.74-11.79,2.06-3.24,6.32-3.73,9.86-3.74,12.1.15,24.43-4.72,32.42-14,12-13.75,15.94-32.59,16-50.39,0-27,.1-54-.06-80.93,0-16.22-1.7-32.67-7.36-48a35.29,35.29,0,0,0-24.53-21.78c-4.14-1.35-8.94-.65-12.54-3.32-2.44-1.9-2.64-5.29-2.52-8.12.11-8.17-.14-16.35.11-24.51,0-3.72,3.34-6,6.56-7C3707.67,251.87,3743.92,237,3776,215a199.56,199.56,0,0,0,24.38-19.69C3802.21,193.54,3803.83,191.4,3806.13,190.12Z"/>
                  <path class="cls-1" d="M4507.53,200.63c6.44-.68,13-.21,19.48-.3,4.74-.15,9.67,2.37,11.34,7,11.09,29.36,21.94,58.83,33,88.22,1.19,3.35,2.7,6.76,2.53,10.4-.14,3-2.36,5.5-4.85,6.93-5,3-10,6-15,9-2.4,1.35-5.19,3-8,2.07-2.79-.72-4.63-3.09-6.37-5.15a215.9,215.9,0,0,0-38.17-39.3,174.21,174.21,0,0,0-51-27.24c-18.71-6.23-39.35-8.92-58.53-3.23-8.09,2.53-16.25,6.59-21.16,13.74-5.17,7.5-6.08,17.17-4.67,26,1.95,10.76,9.77,19.5,18.87,25.07,17.21,10.48,37.05,14.95,56.07,21,17,4.61,34.07,8.89,50.93,14,15.53,4.85,31.32,9.44,45.62,17.4,15.26,8.27,29.56,18.9,40.15,32.79a91.37,91.37,0,0,1,18.89,51.95c1.17,21.06-2.73,42.78-13.51,61.1C4574,527.9,4560.41,541,4545,550.77c-16.37,10.35-35,16.67-54.07,19.83-33.27,5.32-68.08,3.65-100-7.72-7.05-2.36-13.69-5.73-20.51-8.58-2.53-1-6.62-1.6-7.71,1.6-1.29,5.41,2.95,10.55,1.38,15.91-1.16,2.85-4.54,3.35-7.18,3.4-8,.06-15.95,0-23.91,0-3.72,0-7.72-.22-10.72-2.61-3.22-2.3-4.79-6-6.57-9.38q-29.31-54.69-58.64-109.37c-2.91-4.54-1.9-11.2,3.07-13.81,7.51-4.53,15.16-8.87,22.7-13.39a11.35,11.35,0,0,1,9.77-1.26c3.46,1.42,5,5.06,7,8,18.9,28.14,42.78,53.68,72.51,70.47,30.86,17.73,67.39,24.54,102.68,21.24,10.74-1,21.65-3.07,31.34-8,8.11-4.1,15.07-11.14,17.62-20,3.07-10.42,2.09-23.06-5.8-31.16-5.06-4.95-9.8-10.44-16.07-13.89-5.24-3-10.85-5.23-16.26-7.83-10.79-5.09-22.44-7.87-33.75-11.45-18.64-5.8-37.46-11.05-55.93-17.36-20.85-7.17-41.24-15.93-60.16-27.29-14.18-8.57-27.35-19.35-36.62-33.21-6.14-9.32-11.29-19.49-13.48-30.49-3.69-19.36-3.57-40,3.81-58.55,6.53-16.73,19-30.6,33.74-40.68,15.85-11,34.59-17.22,53.58-20a201,201,0,0,1,75.27,3.55c16.27,4.31,32.46,9.6,47.25,17.78a2.85,2.85,0,0,0,4.55-1.5c1.18-6.47-3-12.54-2.18-19A6.3,6.3,0,0,1,4507.53,200.63Z"/>
                  <path class="cls-1" d="M2387.71,216.58a172.56,172.56,0,0,1,58.2-13.44c23.9-1.08,48.13.91,71.13,7.79a155.38,155.38,0,0,1,55,29c23.71-8.9,46.86-19.76,67.71-34.23,1.93-1.21,3.87-2.66,6.24-2.93,2.18-.94,2.3,1.68,2.32,3.17q0,102.46,0,204.94c0,24.2-1.48,49.81,9.68,72.11,5.63,11.36,17.57,18.61,30,20,3.93.24,8.75,1.92,9.4,6.41.48,7.52,0,15.09.21,22.63-.1,3.78.54,8.28-2.38,11.23-2.38,2.5-6.05,2.72-9.25,2.73a338.81,338.81,0,0,0-78.88,8.7c-16.12,3.4-31.11,10.44-46.18,16.88-3.89,2-8.09,3.53-12.51,3-.44-4.19.69-8.32,1.1-12.47,2.43-17.25,4.31-34.65,7.15-51.81-3.24,6.42-6.39,12.95-10.77,18.71a142.75,142.75,0,0,1-21.4,22.55c-13.36,10.68-29.77,17-46.4,20.37a148,148,0,0,1-73-4.28c-31.69-10.46-59.18-32-78.91-58.73-11.48-15.94-19.09-34.3-24.72-53-8.43-28.45-10.46-58.44-8.87-87.95,1.39-23.23,5.66-46.45,14.34-68.1,7.55-18.94,18.14-36.94,32.79-51.27A161.46,161.46,0,0,1,2387.71,216.58Zm68.71,29.95a79.55,79.55,0,0,0-37.58,15.14c-10.16,7.86-17.45,18.85-22.66,30.46-9.7,21.51-12.75,45.39-12.59,68.8-.32,25.07,2.28,50.39,9.83,74.38,5.57,17.49,14.07,34.24,26.19,48.11,11,12.85,25.93,22.59,42.56,26.26,17.77,3.87,37.12,2.41,53.28-6.37,10.46-5.32,18.49-14.27,25.32-23.61,4-5.84,8.44-12.36,7.93-19.78q-.09-64.5,0-129c-.08-3.84.25-7.72-.36-11.52a117.52,117.52,0,0,0-17.59-43.13A60,60,0,0,0,2512,257.13C2495.75,246.36,2475.36,244,2456.42,246.53Z"/>
                  <path class="cls-1" d="M4057.63,204.71c13.2-1.64,26.54-1.23,39.77-.08,22.09,2,44.35,6.54,64.21,16.76,29.92,15.75,51.8,45.6,58.77,78.6.61,3,.73,6.44-1.17,9.05s-5.28,3.57-8.26,4.4c-27.37,7.22-54.68,14.65-82.06,21.83-3.51,1.06-10.28.81-9.49-4.4,1.11-9.94,1.69-20.09-.33-30-1.93-10.58-7-20.74-15.2-27.85-13-11.34-31.3-13.7-47.91-12.63a56,56,0,0,0-41.32,23c-12.54,16.9-18.73,37.66-21.35,58.32-2.77,25.3-3,51.06,1.6,76.16,3.38,18.51,9.5,36.68,19.35,52.8A80.38,80.38,0,0,0,4053,502.9a93.55,93.55,0,0,0,36,6c10.28-.19,20.63-1.27,30.48-4.41a113.6,113.6,0,0,0,53.88-37.17c2.81-3.22,4.95-7,7.84-10.15,3.23-3.65,9.2-3.34,12.88-.48,6.44,4.59,13,9.06,19.39,13.72a10.5,10.5,0,0,1,4,12c-12.14,27.68-32.75,51.89-59.12,66.89-20,11.5-42.52,17.94-65.29,20.8-24,3.22-48.75,1.83-71.91-5.41a164.77,164.77,0,0,1-81.37-57.64c-23.33-30.77-36.86-68.64-39.57-107.08-2.34-42.68,7.27-86.79,31.44-122.47a143.37,143.37,0,0,1,37.37-38.7A187.23,187.23,0,0,1,4057.63,204.71Z"/>
                  <path class="cls-1" d="M2951.81,214.7c2.69-3.33,7.35-3.29,11.26-3.4,53.32,0,106.65-.06,160,0,4.69-.26,10.22,2.21,10.75,7.44.5,7.66,0,15.36.23,23,.11,3.57-.08,7.68-3,10.22-3.41,2.83-8.12,1.94-12.16,2.32-6,.32-12.45,2.24-16,7.36-3.78,5.62-3.25,12.81-1.73,19.09,3.65,14.83,9.88,28.86,16.14,42.74q22.79,49.77,45.51,99.57c8.07-15.27,15.19-31.05,22.92-46.5q15-30.92,30.08-61.8c5.67-12.12,11.29-24.39,14.47-37.44,1.11-5.47,1.89-11.66-.95-16.74-1.84-3.46-5.6-5.44-9.34-6-6.65-1-13.39.1-20-.63a8.65,8.65,0,0,1-7.75-8c-.44-6.36-.06-12.75-.19-19.12.07-4-.57-8.61,2.09-12,2.47-3.38,7.08-3.47,10.9-3.59q64,0,128.05,0c3.85.05,7.88-.25,11.61,1,3.33,1.36,5.2,5,5.17,8.53,0,8,0,16.05,0,24.07.12,4-2.54,8.24-6.69,8.91-7.61,1.23-15.63-.87-23,1.93-7.47,2.57-12.89,8.74-17.12,15.14-8.6,13-14.5,27.5-21.69,41.27q-98.82,199.2-197.79,398.33c-1.23,2.29-2.82,4.6-5.28,5.64-3.1,1.41-6.68.6-9.58-.83-11.61-5.7-23-11.77-34.63-17.43-2.93-1.46-6.24-3.08-7.5-6.29-1.23-2.91-.29-6.12,1-8.81q39.45-84.54,78.88-169.1Q3053.26,403.28,3000,292.94c-5.17-10.2-10.25-20.57-17.29-29.64-5.09-6.53-13.58-9.39-21.65-9.07-4.44.37-9.59-1.59-10.77-6.28-1.18-5.92-.31-12-.56-18C2949.94,224.87,2948.58,219.09,2951.81,214.7Z"/>
                </g>
                <g>
                  <path class="cls-2" d="M0,15.9q157.52,0,315,0c8.91.07,18.14,3,24.54,9.39,6.05,5.86,8.81,14.36,9.26,22.61.67,9.79-1.27,20.38-7.91,28-6.42,7.33-16.33,10.68-25.88,10.83q-122.13,0-244.27,0,0,84.22,0,168.46H175c9.22.06,18.79,2.85,25.51,9.4s9.44,16.14,9.32,25.29c.26,8.68-1.71,17.84-7.36,24.66-6.12,7.45-15.88,11.22-25.36,11.43H70.77q0,84.23,0,168.45,121.13.07,242.25,0c9,.09,18.31,2.23,25.2,8.25,6.76,5.72,10,14.59,10.58,23.24.78,10.08-1.09,21-8,28.82-6.69,7.47-17,10.64-26.77,10.73q-157,0-314,0Z"/>
                  <path class="cls-2" d="M576.62,185.71c17.41-1.83,35-.82,52.42-1.08h85c12.16-.18,25.07.29,35.93,6.43a27.27,27.27,0,0,1,13.38,19.28c1.75,10.32.65,22.13-6.77,30.14-7.33,7.85-18.34,10.67-28.68,11.68-11.6,1-23.26.34-34.88.51q-48.51,0-97,0c-15.25.93-28.58,9.78-39.81,19.49-14.61,12.34-29.18,24.72-43.86,37-6.78,5.65-12.28,13.65-12.31,22.78,0,26.33,0,52.66,0,79-.06,5.66-.27,11.58,2.13,16.86,3.41,7.77,10.3,13.15,16.71,18.39q19.49,16.43,38.94,32.89c11.8,10,26.26,18.69,42.27,18.31q50,0,100,0c12.37.27,24.94-1,37.11,1.86,8.23,1.86,16.56,5.69,21.49,12.83,5.65,8,6.26,18.53,4.58,27.93a27.27,27.27,0,0,1-13.37,18.92c-9.36,5.32-20.4,6.19-30.94,6.52q-47.94,0-95.9,0c-14.69,0-29.41.26-44.06-1a83.32,83.32,0,0,1-31.19-8.62c-13.09-6.53-24.16-16.25-35.36-25.51q-19.32-16.1-38.68-32.16c-12.63-10.33-24.82-22-32.23-36.72s-9.18-31.36-9.51-47.56v-62c-.14-19.84-.36-40.46,7.52-59.07,6.73-16.15,19.41-28.83,32.7-39.79q24.82-20.67,49.69-41.31c11.64-9.64,24.36-18.57,39-22.92A89.46,89.46,0,0,1,576.62,185.71Z"/>
                  <path class="cls-2" d="M970.64,185.75c12.39-1.53,24.89-1.06,37.34-1.12h48c13.83.4,27.84,1.86,40.91,6.66,16.59,6.08,30.52,17.34,44,28.4,14.44,11.9,29.77,24,38.19,41.19s8.31,36.47,8.62,55q0,58,0,116.07c-.19,16.08-.2,32.6-5.71,47.94-5.7,16.87-18.33,30-31.27,41.73-11.46,10-23.08,20-35.85,28.33a87.52,87.52,0,0,1-29,12.4c-11.11,2.51-22.56,2.76-33.89,3.08H996c-18.88-.11-38.57-.55-55.95-8.87-16.25-7.82-30-19.79-43.63-31.35-13.14-11.43-26.21-24-33.32-40.17-6.32-14.15-7.42-29.89-7.68-45.19q0-60,0-119.93c0-14.34-.06-28.85,3-42.93a70,70,0,0,1,13.26-28.41c9.78-12.51,22.48-22.23,34.64-32.28,12.79-10.36,26.26-20.52,42.07-25.77A108.05,108.05,0,0,1,970.64,185.75Zm9.93,68c-10.72,1.68-20.32,7.31-28.56,14.15-7.65,6.33-15.21,13-21.24,20.9a35.7,35.7,0,0,0-7.21,22.09c-.07,42,0,84,0,126,0,5.59.5,11.32,2.77,16.5,3.28,7.56,9.05,13.68,15,19.29,8.19,7.4,16.53,15,26.66,19.66,8.44,4,17.89,4.94,27.11,5.06h48c9.39.05,19-.16,28-3.34,8.88-3,16.45-8.74,23.51-14.74s13.91-12.2,19.12-19.83a33.27,33.27,0,0,0,5.88-18.53q0-66.54,0-133.06c-.25-12.05-8.29-21.94-16.67-29.8-7.51-6.95-15.2-13.93-24.23-18.87-8.4-4.61-18.06-6.45-27.57-6.53q-20,0-40,0C1000.82,252.93,990.59,251.94,980.57,253.73Z"/>
                </g>
                <g>
                  <path class="cls-3" d="M4579.08,177.77s44.64-38.68,89.79-61.75a615.46,615.46,0,0,1,87.28-36.12s6,13-69.72,57.18-95.31,48.16-95.31,48.16,88.28,5,157.51-52.67,81.26-91.3,81.26-91.3-71.23-10-143.46,26.09S4579.08,177.77,4579.08,177.77Z"/>
                  <path class="cls-3" d="M4628,266.59s47.29-58,155.54-50.7,200.39,115.55,200.39,115.55-57.05,61.92-157.49,59S4628,284.63,4628,284.63s71.18,25.36,144.32,37.06,135.06,9.75,135.06,9.75-35.59-33.15-101.42-47.78S4628,266.59,4628,266.59Z"/>
                </g>
              </svg>
            </div>
          </div>
          </body>
          </html`;
    };
    const done = {};
    const tables = [];
    const maps = {};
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
      if (!maps[item.stationID]) {
        const station = stationData.filter((station) => station.stationID === item.stationID)[0];
        setCurMapCoord([station.coordinates[1], station.coordinates[0]]);
        mapRef.current.fitToCoordinates([{ latitude: station.coordinates[1], longitude: station.coordinates[0] }], {
          // animated: true,
          edgePadding: {
            top: 240,
            right: 40,
            bottom: 140,
            left: 40,
          },
        });
        const screenshot = await mapRef.current.takeSnapshot({
          width: 255,
          height: 230,
          format: 'png', // image formats: 'png', 'jpg' (default: 'png')
          region: {
            latitude: station.coordinates[1],
            longitude: station.coordinates[0],
            latitudeDelta: 0.001,
            longitudeDelta: 0.001,
          },
          quality: 1, // image quality: 0..1 (only relevant for jpg, default: 1)
          result: 'file', // result types: 'file', 'base64' (default: 'file')
        });    
      
        // console.log(screenshot)

        maps[item.stationID] = screenshot;
        item.map = screenshot;
      } else {
        item.map = maps[item.stationID];
      }
      let lastDate = 0;
      let curImages = images.filter(
          (image) =>
            image.stationID === item.stationID &&
            image.dir === item.dir &&
            exports.some((i) => i.stationID === image.stationID && i.dir === image.dir && i.date === image.date)
        )
      for (const image of curImages) {
        const maxYear = parseInt(image.date.replace(/-/g, '').substr(0, 4));
        if (maxYear > lastDate) lastDate = maxYear;
        //   const newImage = await getDataURL(`${image.image}&dontcache=${Date.now()}`)
        //   image.image = newImage
      }
      const stationNumber = stationData.filter((station) => station.stationID === item.stationID)[0].stationNumber;
      const continuationMax = Math.ceil(curImages.length / 5);
      tables.push(await createTable(item, curImages, lastDate, tables.length + 1, 1, continuationMax, item.stationID));
      if (curImages.length > 5) {
        {
          let index = 10;
          while (index < curImages.length) {
            tables.push(
              await createTable(
                item,
                curImages.slice(index - 5, index),
                lastDate,
                tables.length + 1,
                index / 5,
                continuationMax,
                item.stationID
              )
            );
            index += 5;
          }
          if (curImages.length % 5 !== 0) {
            tables.push(
              await createTable(
                item,
                curImages.slice(index - 5, curImages.length),
                lastDate,
                tables.length + 1,
                continuationMax,
                continuationMax,
                item.stationID
              )
            );
          }
        }
      }
    }
    const html = tables.join('');
    const { uri } = await Print.printToFileAsync({
      html,
      width: 842,
      height: 595,
      margins: {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
      },
    });

    const handlePreview = () => {
      setPdfUri(uri);
      setShowMainNav(false);
      console.log('ASDASDSAD');
    };
    preview ? handlePreview() : await shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
  };

  const dirMap = [
    { label: 'North', value: 'N' },
    { label: 'Northeast', value: 'NE' },
    { label: 'East', value: 'E' },
    { label: 'Southeast', value: 'SE' },
    { label: 'South', value: 'S' },
    { label: 'Southwest', value: 'SW' },
    { label: 'West', value: 'W' },
    { label: 'Northwest', value: 'NW' },
  ];

  const filterPage = () => {
    //replace 400 with your initial start row in the variable below
    let restoredFilters = originaFilters
    const defaultFilterArea = [414, 0, 844, 9];
    const defaultFilterHeight = Math.round(((844 - 400) / 844) * deviceHeight);
    const backButtonHeight = defaultFilterHeight * 0.15;
    const dateButtonHeight = defaultFilterHeight * 0.2;
    const directionButtonHeight = defaultFilterHeight * 0.25;
    const photoStationButtonHeight = defaultFilterHeight * 0.2;
    const dirButtonStyle = {
      height: 46,
      width: deviceWidth * 0.17,
      marginHorizontal: deviceWidth * 0.027,
      marginBottom: 24,
      borderRadius: 9999,
    };
    const totalWidth = deviceWidth * 0.92;
    const stationRowHeight = Math.ceil(10 / 3) * 56;
    const stationRowNumber = stationRowHeight / (deviceHeight / 844);
    const stationRowStart = 844 - stationRowNumber - 414;
    const stationButtonStyle = {
      height: 40,
      width: totalWidth / 3 - 20,
      // marginHorizontal: deviceWidth * 0.027,
      marginHorizontal: 10,
      marginBottom: 16,
      borderRadius: 5,
    };
    const directions = ['N', 'S', 'E', 'W', 'NE', 'SE', 'NW', 'SW'];
    const openDate = () => {
      if (filterState === 'date') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('date');
        setFilterSize([74, 0, 844, 9]);
      }
    };
    const openDir = () => {
      if (filterState === 'dir') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('dir');
        setFilterSize([218, 0, 844, 9]);
      }
    };
    const openStation = () => {
      if (filterState === 'station') {
        setFilterState('');
        setFilterSize(defaultFilterArea);
      } else {
        setFilterState('station');
        setFilterSize([stationRowStart, 0, 844, 9]);
      }
    };

    const setDate = (date) => {
      setSelectedDate(JSON.stringify(date).substring(1, 11));
    };
    const setDirs = (dir) => {
      console.log(selectedDirs);
      if (selectedDirs.includes(dir)) {
        const newDirs = selectedDirs.filter((i) => i !== dir);
        setSelectedDirs(newDirs);
      } else {
        setSelectedDirs((prev) => [...prev, dir]);
      }
    };
    const setStations = (stationID) => {
      if (selectedStations.includes(stationID)) {
        const newStations = selectedStations.filter((i) => i !== stationID);
        setSelectedStations(newStations);
      } else {
        setSelectedStations((prev) => [...prev, stationID]);
      }
    };
    const clearFilters = () => {
      setSelectedDate(null);
      setSelectedDirs([]);
      setSelectedStations([]);
      setFilteredImages(images);
      setOriginalFilters(null)
    };


    const restoreFilters = () => {
      console.log(restoredFilters)
      if (restoredFilters) {
        setSelectedDate(restoredFilters.date);
        setSelectedDirs(restoredFilters.dirs);
        setSelectedStations(restoredFilters.stations);
      }
    };
    
    const applyFilters = () => {
      let newImages = images;
      if (selectedDate) {
        console.log('ASDASDAS');
        newImages = newImages.filter((img) => {
          return img.date === selectedDate;
        });
      }
      if (selectedStations.length) {
        newImages = newImages.filter((img) => {
          return selectedStations.includes(img.stationID);
        });
      }
      if (selectedDirs.length) {
        newImages = newImages.filter((img) => {
          return selectedDirs.includes(img.dir);
        });
      }
      setOriginalFilters({ date: selectedDate, dirs: selectedDirs, stations: selectedStations });
      setFilteredImages(newImages);
      setShowFilter(false);
      setShowMainNav(true);
    };
    return (
      <View style={{ ...gridArea(844, 9, filterSize), backgroundColor: 'rgba(0,0,0,0.83)', ...styles.popup, paddingHorizontal: "4%" }}>
        <View style={{ alignItems: 'center', flexDirection: 'row', marginTop: 28 }}>
          <TouchableOpacity
            onPress={() => {
              restoreFilters();
              setShowFilter(false);
              setShowMainNav(true);
            }}
            style={{ width: 27 }}
          >
            <EcoBackArrow />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Filter</Text>
        </View>
        <View style={{ ...styles.line, paddingBottom: 20 }}></View>

        {filterState === 'date' ?
          <View style={{ paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#5a5a5a' }}>
            <TouchableOpacity
              onPress={() => openDate()}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Date</Text>
              <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
            {!selectedDate ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 16 }}>
                Selected: {selectedDate}
              </Text>
            )}

            <View style={{ marginTop: 28 }}>
              <CalendarPicker
                initialDate={selectedDate ? selectedDate : new Date()}
                selectedStartDate={selectedDate ? selectedDate : new Date()}
                onDateChange={setDate}
                textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
                selectedDayStyle={{ backgroundColor: '#76b1cc' }}
                selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}
                monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
                yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
                todayBackgroundColor='#1e1e1e'
                todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
              />
            </View>
          </View>
        : <View>
            <TouchableOpacity
              onPress={() => openDate()}
              style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Date</Text>
                <EcoDownArrow />
              </View>
            {!selectedDate ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 16, }}>
                Selected: {selectedDate}
              </Text>
            )}
              {/* {selectedDate.length === 0 ? null : <Text style={{...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12}}>Selected: {selectedDate}</Text>} */}
            </TouchableOpacity>
          </View>
        }

        {/* <TouchableOpacity
          onPress={() => {
            openDate();
          }}
        >
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20}}>
            <Text style={{ color:'#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Date</Text>
            {filterState === 'date' ? <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} /> : <EcoDownArrow />}
          </View>

        </TouchableOpacity>
        {filterState === 'date' ?
          <View style={{paddingVertical: 28}}>
            <CalendarPicker 
              onDateChange={setDate} 
              textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
              selectedDayStyle={{ backgroundColor: '#76b1cc' }}
              selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}
              monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
              yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
              todayBackgroundColor='#1e1e1e'
              todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }} />
            </View>
        : null} */}

        {filterState === 'dir' ?
          <View style={{ paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#5a5a5a' }}>
            <TouchableOpacity
              onPress={() => openDir()}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: selectedDirs.length === 0 ? 28 : 0,
              }}
            >
              <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Direction</Text>
              <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
            {selectedDirs.length === 0 ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 16, marginBottom: 28 }}>
                Selected: {selectedDirs.join(', ')}
              </Text>
            )}

            <View style={{ height: 130, flexWrap: 'wrap', flexDirection: 'row' }}>
              {directions.map((dir, idx) => {
                return (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setDirs(dir);
                    }}
                  >
                    <View
                      style={{
                        ...dirButtonStyle,
                        backgroundColor: selectedDirs.includes(dir) ? '#76b1cc' : '#3f3f3f',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text
                        style={{
                          ...styles.medium,
                          fontSize: 15,
                          color: selectedDirs.includes(dir) ? '#f1f1f1' : '#cccccc',
                        }}
                      >
                        {dir}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        : <View>
            <TouchableOpacity
              onPress={() => openDir()}
              style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Direction</Text>
                <EcoDownArrow />
              </View>
              {selectedDirs.length === 0 ? null : (
                <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12 }}>
                  Selected: {selectedDirs.join(', ')}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        }
        {/* 
        <TouchableOpacity onPress={() => openDir()}>
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20}}>
            <Text style={{ color:'#ededed', fontSize: 15, fontFamily: 'Poppins-Medium', marginBottom: filterState === 'dir' ? 28 : 0}}>Direction</Text>
            {filterState === 'dir' ? <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} /> : <EcoDownArrow />}
          </View>
          {selectedDirs.length === 0 ? null : <Text style={{...styles.italicText, color: '#cccccc', fontSize: 13}}>Selected: {selectedDirs}</Text>}
          {filterState === 'dir' ? null : <View style={{...styles.line}}></View>}
        </TouchableOpacity>
        {filterState === 'dir' ?
          <View style={{ height: 140, flexWrap: 'wrap', flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#5a5a5a' }}>
            {directions.map((dir, idx) => {
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => {
                    setDirs(dir);
                  }}
                >
                  <View style={{ ...dirButtonStyle, backgroundColor: selectedDirs.includes(dir) ? '#76b1cc' : '#3f3f3f', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ ...styles.medium, fontSize: 15, color: selectedDirs.includes(dir) ? "#f1f1f1" : "#cccccc" }}>{dir}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        : null} */}

        {filterState === 'station' ?
          <View>
            <View>
              <TouchableOpacity onPress={() => openStation()} style={{ paddingVertical: 20 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Photo Station(s)</Text>
                  <EcoDownArrow />
                </View>
                {/* {selectedStations.length === 0 ? null : <Text style={{...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12}}>Selected:{" "}
                  {stationData.map((station, idx) => {
                    if (selectedStations.includes(station.stationID)) return selectedStations[selectedStations.length - 1] === station.stationID ? station.stationName : `${station.stationName}, `
                    })}</Text>} */}
              </TouchableOpacity>
            </View>
            <ScrollView
              style={{
                width: deviceWidth,
                height: stationData.length > 15 ? Math.ceil(15 / 3) * 52 : Math.ceil(stationData.length / 3) * 56,
              }}
            >
              {selectedStations.length === 0 ? null : (
                <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13 }}>
                  Selected:{' '}
                  {stationData.map((station, idx) => {
                    if (selectedStations.includes(station.stationID))
                      return selectedStations[selectedStations.length - 1] === station.stationID ?
                          station.stationName
                        : `${station.stationName}, `;
                  })}
                </Text>
              )}
              <View
                style={{
                  width: totalWidth,
                  height: Math.ceil(stationData.length / 3) * 56,
                  flexWrap: 'wrap',
                  flexDirection: 'row',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    if (selectedStations.length === stationData.length) {
                      setSelectedStations([]);
                    } else {
                      const all = [];
                      for (const station of stationData) {
                        all.push(station.stationID);
                      }
                      console.log(all);
                      setSelectedStations(all);
                    }
                  }}
                >
                  <View
                    style={{
                      ...stationButtonStyle,
                      backgroundColor: selectedStations.length === stationData.length ? '#76b1cc' : '#3f3f3f',
                      alignItems: 'center', 
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ 
                      color: selectedStations.length === stationData.length ? '#f1f1f1' : '#cccccc',
                      fontSize: 14, 
                      fontFamily: 'Poppins-SemiBold',
                    }}>
                      {selectedStations.length === stationData.length ? 'Deselect' : 'All'}
                    </Text>
                  </View>
                </TouchableOpacity>
                {stationData.map((station, idx) => {
                  return (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => {
                        setStations(station.stationID);
                      }}
                    >
                      <View
                        style={{
                          ...stationButtonStyle,
                          backgroundColor: selectedStations.includes(station.stationID) ? '#76b1cc' : '#3f3f3f',
                          alignItems: 'center', 
                          justifyContent: 'center',
                        }}
                      >
                        <Text style={{
                          color: selectedStations.length === stationData.length ? '#f1f1f1' : '#cccccc',
                          fontSize: 14, 
                          fontFamily: 'Poppins-SemiBold',
                         }}
                         numberOfLines={1}>
                          {station.stationName}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        : <View>
            <TouchableOpacity onPress={() => openStation()} style={{ paddingVertical: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: 15, fontFamily: 'Poppins-Medium' }}>Photo Station(s)</Text>
                <EcoDownArrow />
              </View>
              {selectedStations.length === 0 ? null : (
                <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: 13, marginTop: 12 }}>
                  Selected:{' '}
                  {stationData.map((station, idx) => {
                    if (selectedStations.includes(station.stationID))
                      return selectedStations[selectedStations.length - 1] === station.stationID ?
                          station.stationName
                        : `${station.stationName}, `;
                  })}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        }

        {/* <TouchableOpacity onPress={() => openStation()}>
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20}}>
            <Text style={{ color:'#ededed', fontSize: 15, fontFamily: 'Poppins-Medium'}}>Photo Station(s)</Text>
            {filterState === 'station' ? <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} /> : <EcoDownArrow />}
          </View>
        </TouchableOpacity> */}
        {/* {filterState === 'station' ?
          <ScrollView style={{ width: deviceWidth }}>
            <View
              style={{
                width: deviceWidth,
                height: Math.ceil(stationData.length / 4) * 90,
                flexWrap: 'wrap',
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  const all = [];
                  for (const station of stationData) {
                    all.push(station.stationID);
                  }
                  console.log(all);
                  setSelectedStations(all);
                }}
              >
                <View
                  style={{
                    ...stationButtonStyle,
                    backgroundColor: selectedStations.length === stationData.length ? 'blue' : 'gray',
                  }}
                >
                  <Text style={{ color: 'white' }}>All</Text>
                </View>
              </TouchableOpacity>
              {stationData.map((station, idx) => {
                return (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setStations(station.stationID);
                    }}
                  >
                    <View
                      style={{
                        ...stationButtonStyle,
                        backgroundColor: selectedStations.includes(station.stationID) ? 'blue' : 'gray',
                      }}
                    >
                      <Text style={{ color: 'white' }}>{station.stationName}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        : null} */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 44 }}>
          <TouchableOpacity
            onPress={() => clearFilters()}
            style={{
              ...styles.grayButton,
              width: deviceWidth / 2 - 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...styles.buttonText }}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => applyFilters()}
            disabled={selectedDate === null && selectedDirs.length === 0 && selectedStations.length === 0}
            style={[
              selectedDate === null && selectedDirs.length === 0 && selectedStations.length === 0 ? styles.grayButton : styles.blueButton,
              {
                width: deviceWidth / 2 - 24,
                alignItems: 'center',
                justifyContent: 'center',
              }
            ]}
          >
            <Text style={[
              selectedDate === null && selectedDirs.length === 0 && selectedStations.length === 0 ? styles.disabledText : styles.buttonText 
            ]}>Apply</Text>
          </TouchableOpacity>
          {/* <Button title='Clear' onPress={() => clearFilters()} />
          <Button title='Apply' onPress={() => applyFilters()} /> */}
        </View>
      </View>
    );
  };

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
      {!pdfUri.length ?
        <>
          {!showFilter ?
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View
                style={{
                  backgroundColor: '#F1F1F1',
                  marginTop: 68,
                  marginRight: -8,
                  borderRadius: 999,
                  alignSelf: 'flex-end',
                  alignItems: 'flex-start',
                }}
              >
                <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 10 }}> {exports.length} </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                    <EcoLeave />
                  </TouchableOpacity>
                  <Text style={{ ...styles.headerText }}>Export</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={async () => {
                      setExportState(true);
                      await print(true);
                      setShowMainNav(false);
                    }}
                    style={{ marginRight: 20 }}
                  >
                    <EcoPreview />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setShowExportPopup(true);
                      setShowMainNav(false);
                      setExportState(false);
                    }}
                  >
                    <EcoDownload />
                  </TouchableOpacity>
                </View>
              </View>

              <View>
                <Text style={{ ...styles.italicText, marginLeft: 39, marginTop: 12 }}>
                  Please select photos to export.
                </Text>
              </View>

              <View
                style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', marginTop: 20, marginBottom: 24 }}
              ></View>

              <View
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}
              >
                <TouchableOpacity onPress={() => handleCheckAll()}>
                  <Text style={{ ...styles.semiBold, color: '#93ddff' }}>Select All {exports.length > 1 ? `(${exports.length})` : null}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => {
                    setShowFilter(true);
                    setShowMainNav(false);
                  }}
                >
                  <Text style={{ ...styles.semiBold, color: '#93ddff', marginRight: 8 }}>
                    {/* Filter {filterTotalState} */}
                    Filter{filterTotalState ? ` (${filterTotalState})` : null}
                  </Text>
                  <EcoFilter />
                </TouchableOpacity>
              </View>

              {/* <Button title="Export" onPress={() => print()} />
              <Button title="Filter" onPress={() => {setShowFilter(true); setShowMainNav(false)}} /> */}
              <FlatList
                initialNumToRender={3}
                maxToRenderPerBatch={2}
                onEndReachedThreshold={0.1}
                data={
                  stationData.map((station, idx) => {
                    return filteredImages.map((image, imgIDX) => {
                      if (image.stationID === station.stationID) {
                        return {station: station, image: image, idx: idx, imgIDX: imgIDX}
                      }
                    })
                  })
                }
                renderItem={
                  ({item}) => {
                    if (!item) return null
                    return (item.map(i => {
                    if (i === undefined) return null
                    const {station, image, idx, imgIDX} = i
                      return (
                        <View
                          key={idx + imgIDX}
                          style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
                        >
                          {(
                            !exports.some(
                              (item) =>
                                (item.dir === image.dir) &
                                (item.date === image.date) &
                                (item.stationID === image.stationID)
                            )        
                          ) ?
                            <Pressable onPress={() => handleCheck(image.date, image.dir, idx)}>
                              <ImageLoader
                                style={{ height: 159, width: deviceWidth - 32, borderRadius: 7, marginBottom: 12 }}
                                img={image.image}
                              />
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                }}
                              >
                                <View>
                                  <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                                    {dirMap.find((i) => i.value === image.dir)?.label}
                                  </Text>
                                  <Text
                                    numberOfLines={1}
                                    style={{ ...styles.italicText, fontSize: 11, marginBottom: 4, maxWidth: deviceWidth * 0.80 }}
                                  >
                                    {station.stationName}
                                  </Text>
                                  <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{image.date}</Text>
                                </View>
                                <View
                                  style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: 9999,
                                    borderColor: 'rgba(204,204,204,0.8)',
                                    borderWidth: 1.75,
                                    backgroundColor:
                                      (
                                        exports.some(
                                          (item) =>
                                            (item.dir === image.dir) &
                                            (item.date === image.date) &
                                            (item.stationID === image.stationID)
                                        )
                                      ) ?
                                        'green'
                                      : null,
                                  }}
                                ></View>
                                {/* <Text style={{color: 'white'}}>{exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "Selected" : "Not Selected"}</Text> */}
                              </View>
                            </Pressable>
                          : <Pressable onPress={() => handleCheck(image.date, image.dir, idx)}>
                              <Image
                                style={{
                                  height: 159,
                                  width: deviceWidth - 32,
                                  borderRadius: 7,
                                  marginBottom: 12,
                                  borderColor: '#76B1CC',
                                  borderWidth: 2.75,
                                }}
                                source={{ uri: image.image }}
                              />
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                }}
                              >
                                <View>
                                  <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                                    {dirMap.find((i) => i.value === image.dir)?.label}
                                  </Text>
                                  <Text numberOfLines={1} 
                                  style={{ ...styles.italicText, fontSize: 11, marginBottom: 4, maxWidth: deviceWidth * 0.80 }}>
  
                                    {station.stationName}
                                  </Text>
                                  <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{image.date}</Text>
                                </View>
                                <View
                                  style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: 9999,
                                    borderColor: '#76B1CC',
                                    borderWidth: 2,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <View
                                    style={{ backgroundColor: '#76B1CC', borderRadius: 9999, width: 18, height: 18 }}
                                  ></View>
                                </View>
                                {/* <Text style={{color: 'white'}}>{exports.some(item => item.dir === image.dir & item.date === image.date & item.stationID === image.stationID) ? "Selected" : "Not Selected"}</Text> */}
                              </View>
                            </Pressable>
                          }
                        </View>
                      )
                    })
                    );
                  }
                }
              />
              <Canvas ref={canvasRef} />
            </View>
          : 
          <>
            <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)'}}>
              </View>
              {filterPage()}
            </>}
        </>
      : <>
          {
            <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
              <View style={{ ...gridArea(844, 9, [68, 1, 844, 8]) }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={() => {
                        setPdfUri('');
                        setShowMainNav(true);
                      }}
                      style={{ width: 32 }}
                    >
                      <EcoBackArrow />
                    </TouchableOpacity>
                    <Text style={{ ...styles.headerText }}>Preview</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={async () => await shareAsync(pdfUri, { UTI: '.pdf', mimeType: 'application/pdf' })}
                    >
                      <EcoDownload />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <ScrollView
                style={{
                  position: 'absolute',
                  top: getPixelsFromRow(130),
                  left: 0,
                  height: getPixelsFromRow(714),
                  width: deviceWidth,
                }}
              >
                <Pressable>
                  <Pdf
                    source={{ uri: pdfUri }}
                    // onLoadComplete={(numberOfPages,filePath) => {
                    //     console.log(`Number of pages: ${numberOfPages}`);
                    // }}
                    // onPageChanged={(page,numberOfPages) => {
                    //     console.log(`Current page: ${page}`);
                    // }}
                    // onError={(error) => {
                    //     console.log(error);
                    // }}
                    // onPressLink={(uri) => {
                    //     console.log(`Link pressed: ${uri}`);
                    // }}
                    style={{ height: deviceHeight }}
                  />
                </Pressable>
              </ScrollView>
            </View>
          }
        </>
      }
      {showExportPopup && (
        <>
          <Pressable
            onPress={() => {
              setShowExportPopup(false);
              setShowMainNav(true);
            }}
            style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 8 }}
          ></Pressable>
          <View
            style={{
              position: 'absolute',
              left: 0,
              width: deviceWidth,
              bottom: 0,
              height: exports.length > 4 
              ? ((((deviceHeight * .1) + 20) * 4) + deviceHeight * .1 + 60) + getPixelsFromRow(108)
              : ((((deviceHeight * .1) + 20) * exports.length) + deviceHeight * .1 + 60) + getPixelsFromRow(108),
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              backgroundColor: '#1e1e1e',
              zIndex: 10,
              paddingHorizontal: '4%',
            }}
          >
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              justifyContent: 'center', 
              width: '30%',
              marginTop: 28,
                }}>
              <TouchableOpacity onPress={() => {setShowExportPopup(false); setShowMainNav(true)}} style={{ width: 27 }}>
                <EcoBackArrow />
              </TouchableOpacity>
              <Text style={{ ...styles.headerText, fontSize: 18, }}>Export ({exports.length})</Text>
            </View>
          

            <View style={{
              marginTop: 20, 
              borderBottomWidth: 1, 
              borderBottomColor: 'rgba(204,204,204,0.6)', 
              marginBottom: 20
              }}></View>

            {!exports.length ?
              <View style={{
                alignItems: 'center',
                marginTop: 16,
              }}>
                <Text style={{fontSize: 14, fontFamily: 'Poppins-Italic', color: '#cccccc'}}>No photos selected for export</Text>
              </View> : null}

            <ScrollView>
              <Pressable>
                {exports.map((item, idx) => {
                  return filteredImages.map((image, imgIDX) => {
                    if (item.stationID === image.stationID && item.dir === image.dir && item.date === image.date)
                      return (
                        <View
                          key={idx}
                          style={{  paddingVertical: 20, flexDirection: 'row' }}
                        >
                          <Image
                            style={{ height: deviceHeight * .1, width: deviceWidth * .44, borderRadius: 7, marginRight: deviceWidth * .04}}
                            source={{ uri: image.image }}
                          />
                          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', flexDirection: 'column', width: deviceWidth * .38 }}>
                            <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                              {dirMap.find((i) => i.value === item.dir)?.label}
                            </Text>
                            <View>
                              <Text numberOfLines={1} style={{ ...styles.italicText, fontSize: 11, marginBottom: 4, maxWidth: 129 }}>
                                {stationData.filter((station) => station.stationID === item.stationID)[0].stationName}
                              </Text>
                              <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{item.date}</Text>
                            </View>
                          </View>
                          <View style={{justifyContent: 'center', alignItems: 'center'}}>
                            <TouchableOpacity onPress={() => setExports(exports.filter(i => i.stationID !== image.stationID || i.dir !== image.dir || i.date !== image.date))} style={{justifyContent: 'center', alignItems: 'center', height: deviceWidth * .08}}>
                              <EcoExportDelete height={deviceWidth * .05} />
                            </TouchableOpacity>
                          </View>
                        </View>

                      );
                  });
                })}
                <View style={{height: getPixelsFromRow(108)}}>

                </View>
              </Pressable>
            </ScrollView>
          </View>
        </>
      )}
      {showExportPopup && 
        <LinearGradient
          start={[0, 0]}
          end={[0, 1]}
          colors={['transparent', '#222222']}
          style={{ ...gridArea(844, 9, [736, 0, 844, 9]), zIndex: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: '4%'}}
        >
          <TouchableOpacity
            onPress={() => {
              setShowExportPopup(false);
              setExports([]);
              setShowMainNav(true);
            }}
            style={{
              ...styles.grayButton,
              width: deviceWidth / 2 - 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...styles.buttonText }}>Clear All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={async () => {
              await print(exportState);
              setShowExportPopup(false);
            }}
            disabled={!exports.length}
            style={[
              !exports.length ? styles.grayButton : styles.blueButton,
              {
              width: deviceWidth / 2 - 24,
              alignItems: 'center',
              justifyContent: 'center',
            }
          ]
          }
          >
            <Text style={[ 
              !exports.length ? styles.disabledText : styles.buttonText,
            ]}>Export</Text>
          </TouchableOpacity>
        </LinearGradient>}

      <View style={{ opacity: 0 }}>
        <MapView mapType='satellite' ref={(ref) => (mapRef.current = ref)}>
          <Marker coordinate={curMapCoord ? { latitude: curMapCoord[0], longitude: curMapCoord[1] } : null} />
        </MapView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: 26,
    fontFamily: 'Poppins-SemiBold',
  },

  popup: {
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  italicText: {
    fontSize: 12,
    fontFamily: 'Poppins-Italic',
    color: '#ededed',
  },

  semiBold: {
    fontSize: 14,
    color: '#ededed',
    fontFamily: 'Poppins-SemiBold',
  },

  medium: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: '#cccccc',
  },

  line: {
    borderBottomColor: '#5a5a5a',
    borderBottomWidth: 1,
  },

  grayButton: {
    backgroundColor: '#3f3f3f',
    borderRadius: 99,
    height: 48,
  },

  blueButton: {
    backgroundColor: '#76b1cc',
    borderRadius: 99,
    height: 48,
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#f1f1f1',
  },

  disabledText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#b1b1b1',
  },
});

export default Export;
