
import { Image, Text, TouchableOpacity, View, StyleSheet, Pressable, FlatList, Platform } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import * as Print from 'expo-print';
import { useUniversalState } from '../../Context';
import { shareAsync } from 'expo-sharing';
import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import { useRef, useState, useEffect } from 'react';
import Canvas from 'react-native-canvas';
import CalendarPicker from 'react-native-calendar-picker';
import MapView, { Marker } from 'react-native-maps';
import { manipulateAsync } from 'expo-image-manipulator';

import EcoLeave from '../assets/icons/EcoLeave.svg';
import EcoFilter from '../assets/icons/EcoFilter.svg';
import EcoDownload from '../assets/icons/EcoDownload.svg';
import EcoPreview from '../assets/icons/EcoPreview.svg';
import EcoBackArrow from '../assets/icons/EcoBackArrow.svg';
import EcoDownArrow from '../assets/icons/EcoDownArrow.svg';
import EcoExportDelete from '../assets/icons/EcoExportDelete.svg';


import Pdf from 'react-native-pdf';
import { LinearGradient } from 'expo-linear-gradient';
import ImageLoader from '../../universalComponents/ImageLoader';
import SlideUp from '../../universalComponents/SlideUp';
import { useDispatch, useSelector } from 'react-redux';
import { startBuffering, stopBuffering } from '../../slices/globalValuesSlice';
import { selectExports, replaceExports } from '../slices/snapDataSlice';
import { use } from 'react';


const useExportHelpers = () => {

// CONTEXT VALUES
  const { setShowMainNav, setLeaving } = useGlobalState();
  const {
    images,
    stationData,
    deviceHeight,
    deviceWidth,
    projectName,
    logo,
    projectClient,
    getPixelsFromRow,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();
    
    
  const dispatch = useDispatch();
    
    
// STATE VALUES
  const exports = useSelector(selectExports);
  //const [exports, setExports] = useState([]);
  const [pdfUri, setPdfUri] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [filterState, setFilterState] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDirs, setSelectedDirs] = useState([]);
  const [selectedStations, setSelectedStations] = useState([]);
  const [filteredImages, setFilteredImages] = useState(images);
  const [originaFilters, setOriginalFilters] = useState(null);
  const [curMapCoord, setCurMapCoord] = useState(null);
  const [exportState, setExportState] = useState(false);
  const [showExportPopup, setShowExportPopup] = useState(false);
  const [filterTotalState, setFilterTotalState] = useState(0);
  const [logoSize, setLogoSize] = useState({ width: 1, height: 1 });
  const [maxNum, setMaxNum] = useState(8);
    

    
    
// REFS
  const canvasRef = useRef(null);
  const mapRef = useRef(null);
    
    
    
    
// CONSTANTS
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

  const totalWidth = deviceWidth * 0.92;

  const stationButtonStyle = {
    height: getResponsiveHeight(40),
    width: totalWidth / 3 - 20,
    marginHorizontal: getResponsiveWidth(10),
    marginBottom: getResponsiveHeight(16),
    borderRadius: 5,
  };

  const dirButtonStyle = {
    height: getResponsiveHeight(46),
    width: deviceWidth * 0.17,
    marginHorizontal: deviceWidth * 0.027,
    marginBottom: getResponsiveHeight(24),
    borderRadius: 9999,
  };
  
  const directions = ['N', 'S', 'E', 'W', 'NE', 'SE', 'NW', 'SW'];
    
    
    
    
    
// ANIMATIONs
    
    
    
    
    
// useEffects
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

    if (selectedStations.length) {
      let max = 0
      selectedStations.forEach((station) => {
        const cur = stationData.find((s) => s.stationID === station);
        if (cur.numDirections > max) max = cur.numDirections;
      });
      setMaxNum(max);
    }

    setFilterTotalState(filterTotal);
  }, [selectedDate, selectedDirs, selectedStations]);


  useEffect(() => {
    Image.getSize(logo, (width, height) => {
      const newSize = constrainImageDimensions(width, height, 200, 55);

      setLogoSize(newSize);
    });
  }, []);

    
    
    
// FUNCTIONS
    const joinTables = async (tables) => {
      return tables.join('');
    }
  const print = async (preview = false) => {
    try {
      dispatch(startBuffering());
      setExportState(true);
      const projectNameFontSize = '2.8vh';
      const stationNumberFontSize = '1.8vh';
      const directionFontSize = '2.1vh';
      const stationNameFontSize = '2.5vh';
      const photoNameFontSize = '1.8vh';
      const clientNameFontSize = '2.1vh';
      const coordinateFontSize = '1.63vh';
      const captionFontSize = '1.26vh';
      const createTable = async (item, images, lastDate, idx, continuationNum, continuationMax) => {
        console.log("MAP", item.map)
        
        return `
        <html>
          <head>
            <link href='https://fonts.googleapis.com/css?family=Poppins' rel='stylesheet'>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
            <style>
              .page {
                width: 87%;
                height: ${Platform.OS === "ios" ? '93.9%' : '90.5%'};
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
                justify-content: flex-start;
                align-items: flex-end;,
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
                width: 15.4%;
                height: 7.2%;
                margin: 0;
                display: flex;
                justify-content: flex-start;
                align-items: flex-end;
                font-family: 'Poppins' !important;
                font-size: ${directionFontSize};
              }

              .directionValue {
                font-weight: 600;
                font-family: 'Poppins' !important;
                margin-left: 3px;
                margin-right: 3px;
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
                width: 255px;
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
                height: 60px;
                margin: 0
                display: flex;
                justify-content: center;
                align-items: center;
              }

              .pageNumber {
                width: 30.3%;
                height: 60px;
                margin: 0;
                font-family: 'Poppins' !important;
                display: flex;
                justify-content: center;
                align-items: center;
              }

              .ecoLogo {
                width: 30.3%;
                height: 60px;
                margin: 0;
                opacity: .4
              }


            </style>
          </head>
          <body>
            <div class='page'>
              <div class='projectInfo'>
                <p class='projectName'>${projectName}</p>
          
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
                <img class='map-image' src="data:image/png;base64,${item.map}" />
              </div>
              <img src="${images[0].imageLink}"/>
              ${
                images.length > 1 ?
                  `<img src="${images[1].imageLink}"/>`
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
                (${item.stationLat.toFixed(6)}, ${item.stationLng.toFixed(6)})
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
                  ` <img src="${images[2].imageLink}"/>`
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
                  ` <img src="${images[3].imageLink}"/>`
                : `<div class='photoText'>
                    <svg width="100%" height="100%" viewBox="0 0 216 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="#CCCCCC" fill-opacity="0.3"/>
                      <path d="M123.535 48H92.4145C91.6333 48 91 48.6333 91 49.4145V74.8764C91 75.6577 91.6333 76.291 92.4145 76.291H123.535C124.316 76.291 124.949 75.6577 124.949 74.8764V49.4145C124.949 48.6333 124.316 48 123.535 48Z" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M112.926 59.3164C114.097 59.3164 115.047 58.3664 115.047 57.1946C115.047 56.0227 114.097 55.0728 112.926 55.0728C111.754 55.0728 110.804 56.0227 110.804 57.1946C110.804 58.3664 111.754 59.3164 112.926 59.3164Z" fill="#C4C4C4"/>
                      <path d="M111.39 68.511L115.932 63.9738C116.197 63.7087 116.557 63.5598 116.932 63.5598C117.307 63.5598 117.667 63.7087 117.932 63.9738L124.95 70.997" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M91 69.3404L100.608 59.7303C100.74 59.5988 100.896 59.4944 101.067 59.4233C101.239 59.3521 101.423 59.3154 101.609 59.3154C101.795 59.3154 101.979 59.3521 102.151 59.4233C102.323 59.4944 102.479 59.5988 102.61 59.7303L119.169 76.2911" stroke="#C7C7C7" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>`
              }hAN
              ${
                images.length >= 5 ?
                  ` <img src="${images[4].imageLink}"/>`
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
                  `<div class='orgLogo'>
                    <img style="margin-left: ${(842 * 0.303 - logoSize.width) / 2}px; margin-top: ${
                      (60 - logoSize.height) / 2
                    }px; height: ${logoSize.height}px; width: ${logoSize.width}px" src="${logo}">
                  </div>`
                : `
              <div class='orgLogo'>
              </div>`
              }
              <div class='pageNumber'>
                Page No. ${idx}
              </div>
              <div class='ecoLogo'>
                <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 3606 821" style="enable-background:new 0 0 3606 821;" xml:space="preserve">
                  <style type="text/css">
                    .st0{fill:#98C93C;}
                    .st1{display:none;}
                    .st2{display:inline;fill:#8C8C8C;}
                    .st3{display:inline;}
                    .st4{fill:#8C8C8C;}
                    .st5{fill:#93DDFF;}
                  </style>
                  <g>
                    <path class="st0" d="M3151.72,329.39c0,0,47.23-57.94,155.33-50.64c108.1,7.3,200.13,115.4,200.13,115.4s-56.97,61.84-157.28,58.92
                      s-198.18-105.66-198.18-105.66s71.09,25.32,144.13,37.01c73.04,11.69,134.88,9.74,134.88,9.74s-35.55-33.11-101.28-47.72
                      S3151.72,329.39,3151.72,329.39z"/>
                    <path class="st0" d="M3107.96,239.09c0,0,44.24-38.33,88.97-61.19c44.73-22.86,86.48-35.79,86.48-35.79s5.96,12.92-69.09,56.66
                      c-75.05,43.74-94.44,47.72-94.44,47.72s87.48,4.97,156.07-52.19s80.52-90.46,80.52-90.46s-70.58-9.94-142.15,25.85
                      C3142.75,165.47,3107.96,239.09,3107.96,239.09z"/>
                  </g>
                  <g class="st1">
                    <path class="st2" d="M1700.44,141.1c3.43-0.85,7.02-0.56,10.55-0.61c7.69,0.09,15.39-0.13,23.09,0.1
                      c6.58,0.17,12.6,4.61,14.84,10.78c15.98,40.46,31.9,80.94,47.86,121.4c1.97,5.43,4.95,10.76,4.84,16.69
                      c-0.17,4.61-4.02,7.89-7.82,9.83c-8.54,4.42-16.99,9.01-25.55,13.39c-4.31,2.2-9.79,2.34-13.78-0.62
                      c-4.79-3.56-7.95-8.75-11.88-13.15c-26.03-30.94-56.72-58.64-92.76-77.41c-15.95-8.19-32.95-14.56-50.65-17.7
                      c-13.6-2.5-27.6-2.59-41.31-0.88c-14.58,1.99-29.49,6.73-40.38,17.04c-7.76,7.22-12.67,17.1-14.66,27.44
                      c-2.2,11.6-2.21,24.15,3.07,34.98c7.53,15.86,22.22,26.73,37.1,35.23c34.57,19.19,73.62,27.34,110.93,39.37
                      c39.29,12.54,78.78,26.48,113.45,49.26c16.59,10.94,31.77,24.35,43.31,40.62c11.22,15.76,18.31,34.34,20.75,53.51
                      c4.67,37.9-4.8,77.92-28.2,108.39c-20.69,27.46-51.03,46.43-83.33,57.31c-24.31,8.29-49.92,12.42-75.54,13.62
                      c-45.75,2.59-92.43-5.62-133.69-25.87c-3.27-1.36-7.14-2.91-10.59-1.27c-1.88,0.8-2.77,2.84-3.08,4.73
                      c-0.96,7.27,4.76,14.12,2.14,21.34c-1.53,4.02-6.42,4.5-10.13,4.49c-12.7-0.14-25.4,0.22-38.09-0.19
                      c-6.5-0.06-12.84-3.58-15.81-9.45c-28.71-53.67-57.38-107.35-86.09-161.02c-2.09-3.92-3.25-8.7-1.56-12.98
                      c1.48-3.79,4.98-6.21,8.37-8.16c10.14-5.83,20.22-11.75,30.37-17.57c4.21-2.44,9.82-3.21,14.1-0.51c4.1,2.6,6.21,7.16,8.92,11.02
                      c22.29,33.22,48.84,63.93,80.62,88.4c31.82,24.57,69.34,42.45,109.27,48.46c24.47,3.61,49.99,3.97,73.82-3.42
                      c17.43-5.39,33.92-15.84,43.72-31.54c10.91-16.9,12.28-38.4,7.59-57.57c-3.52-14.45-12.18-27.36-23.65-36.72
                      c-14.54-11.95-32.16-19.27-49.75-25.45c-22.79-7.79-46.19-13.54-69.29-20.3c-37.18-10.86-73.94-24.19-107.6-43.59
                      c-16.5-9.6-32.19-20.78-45.72-34.3c-13.32-13.33-24.33-29.18-31-46.88c-7.16-19.05-9.25-39.74-7.73-59.96
                      c1.79-21.16,9.54-41.9,22.78-58.58c19.25-24.61,48.07-39.88,77.7-48.27c27.89-7.93,57.08-10.48,85.99-9.79
                      c20.01,0.98,39.83,4.69,59.05,10.32c19.32,5.69,38.22,13.06,55.84,22.85c2.18,1.44,5.08,0.04,5.53-2.47
                      c1.57-7.77-2.04-15.24-3.12-22.81C1692.41,147.69,1695.28,142.13,1700.44,141.1z"/>
                    <path class="st2" d="M2818.3,299.7c1.31-1.02,3.05-0.73,4.66-0.94c-2.32,21.33-5.66,42.57-8.36,63.86
                      c-1.15,9.53-2.89,19.01-3.58,28.58l-1.46,0.41c0.29,0.12,0.86,0.38,1.15,0.51c9.04-15.03,19.83-29.08,32.28-41.46
                      c14.54-14.36,31.91-26.18,51.39-32.67c20.36-7.1,42.4-7.25,63.57-4.5c19.05,2.56,38.02,8.84,53.32,20.77
                      c14.88,11.37,25.37,27.75,31.45,45.33c7.16,20.15,9.31,41.66,9.88,62.92c-0.01,33.32,0,66.65,0,99.97
                      c0.22,12.29-0.66,24.66,0.94,36.88c1.89,14.54,7,29.44,17.8,39.8c8.8,8.69,21.41,12.94,33.67,12.51c3.71-0.08,8.06,0.08,10.72,3.13
                      c2.89,3.19,2.19,7.76,2.28,11.72c-0.14,6.67,0.19,13.35-0.14,20.02c-0.42,4.87-5.15,8.14-9.82,7.92
                      c-63.68,0.1-127.36,0-191.04,0.05c-3.52,0.08-7.48-0.4-9.79-3.35c-2.77-3.26-2.17-7.79-2.23-11.74c0.18-6.7-0.36-13.43,0.29-20.11
                      c0.64-4.6,5.15-7.68,9.65-7.55c7.1,0.17,14.4-1.79,19.92-6.41c7.4-5.96,11.58-14.97,14.15-23.92c3.27-11.66,4.2-23.87,4-35.94
                      c0-42.98-0.01-85.96,0-128.94c-0.45-11.13-1.07-22.46-4.7-33.09c-2.69-7.87-7.26-15.34-14.12-20.21c-9.23-6.8-21.05-8.5-32.22-8.67
                      c-20.21,0.52-39.26,9.62-54.93,21.94c-12.71,10.22-24.03,22.88-30.29,38.1c-0.34,43.61-0.04,87.25-0.15,130.87
                      c0.18,17.79,3.89,36.69,15.74,50.55c8.91,10.62,22.92,16.17,36.65,15.65c4.92-0.45,10.55,2.51,11.04,7.84
                      c0.69,6.64,0.09,13.35,0.32,20.02c-0.1,3.97,0.47,8.63-2.44,11.8c-2.2,2.56-5.73,3.21-8.91,3.15
                      c-66.98,0.01-133.96-0.02-200.94,0.01c-3.76-0.05-7.98,0.37-11.09-2.11c-2.76-2.02-3.57-5.61-3.55-8.83
                      c-0.04-6.69,0.01-13.38-0.02-20.06c-0.06-3.34,0.48-7.11,3.22-9.35c2.75-2.61,6.81-2.49,10.37-2.49
                      c13.06,0.15,26.23-5.46,34.64-15.57c11.06-13.17,14.73-30.82,15.37-47.6c0.02-31.01,0-62.02,0.01-93.02
                      c0.16-9.37-0.34-18.73-1.1-28.07c-1.4-12.64-3.87-25.77-11.37-36.35c-6-8.82-16.12-14.21-26.55-15.66
                      c-3.29-0.56-7.19-0.51-9.46-3.32c-1.87-2.1-1.5-5.06-1.54-7.64c0.09-8.02-0.11-16.05,0.09-24.07c-0.05-4.27,4-6.97,7.82-7.62
                      c45.39-7.32,89.95-21.63,129.99-44.41C2809.51,305.71,2813.91,302.72,2818.3,299.7z"/>
                    <g class="st3">
                      <path class="st4" d="M2571.51,317.17c3.43-2.17,6.46-6.12,11-5.26c0.21,75.18,0.02,150.37,0.09,225.55
                        c-0.18,15.1,0.61,30.49,5.27,44.96c3.35,10.65,10.25,20.67,20.49,25.65c5.53,2.9,11.76,3.81,17.86,4.78
                        c3.24,0.48,6.11,3.2,6.06,6.63c0.13,8.32-0.03,16.65,0.06,24.97c0.06,3.01-0.27,6.47-2.79,8.49c-3.21,2.73-7.63,2.06-11.49,2.3
                        c-27.28,0.1-54.81,2.34-81.15,9.82c-15.5,4.28-30.31,10.67-44.94,17.26c-2.77,1.42-5.93,1.2-8.9,1.13
                        c2.11-21.07,5.7-41.98,7.75-63.05c-9.49,22.18-27.56,40.36-49.15,50.94c-23.87,11.61-51.36,14.29-77.46,10.88
                        c-30.82-4.59-60.05-18.96-82.68-40.37c-21.88-20.55-37.14-47.55-45.41-76.29c-5.62-19.17-8.32-39.12-8.93-59.07
                        c-1.02-35.55,3.45-71.94,18.2-104.6c10.95-24.24,28.02-45.89,49.96-61.09c30.79-21.7,69.46-30.3,106.73-28.29
                        c38.05,1.33,76.33,14.67,104.63,40.62C2529.63,343.76,2551.69,332.08,2571.51,317.17z M2399.11,359.63
                        c-17.83,0.86-35.96,6.53-49.29,18.77c-11.99,10.75-19.74,25.47-24.37,40.72c-6.5,21.5-7.74,44.19-6.98,66.51
                        c0.71,19.37,3.4,38.75,9.03,57.33c7.31,24.2,20.19,47.84,41.03,62.92c25.2,18.51,62.4,20.8,88.41,2.67
                        c11.83-8.4,21.45-20.37,26.37-34.04c0.2-46.99,0.07-94,0.07-141c-1.7-11.37-5.52-22.44-10.66-32.72
                        c-6.47-12.81-16.15-24.26-28.67-31.48C2430.58,361.39,2414.55,358.8,2399.11,359.63z"/>
                    </g>
                    <path class="st2" d="M2020.62,314.29c21.47-2.6,43.33-1.23,64.53,2.94c21.46,4.4,42.49,12.66,59.68,26.49
                      c18.33,14.57,31.29,35.3,37.59,57.76c1.09,4.3,2.71,8.61,2.5,13.11c-0.29,4.4-4.34,7.47-8.35,8.38
                      c-27.15,7.19-54.29,14.44-81.43,21.65c-2.66,0.69-5.45,0.93-8.15,0.63c-2.18-0.31-4.07-2.41-3.45-4.66
                      c1.64-11.3,1.73-22.98-1.05-34.12c-2.04-8.05-5.85-15.77-11.7-21.74c-6.85-7.22-16.25-11.55-25.89-13.58
                      c-14.45-2.96-30.05-2.67-43.63,3.57c-13.44,6.1-23.78,17.61-30.47,30.57c-9.57,18.21-13.32,38.85-14.65,59.21
                      c-1.57,27.09-0.49,54.65,6.76,80.94c4.74,17.07,12.18,33.75,23.96,47.17c12.23,14.27,29.75,23.65,48.3,26.43
                      c18.78,2.68,38.46,1.14,56.04-6.32c21.54-8.87,39.72-24.89,52.51-44.24c2.41-4.11,7.91-6.29,12.25-3.78
                      c5.09,3.02,9.73,6.74,14.65,10.05c3.26,2.44,7.01,4.38,9.63,7.59c2.39,2.88,2.35,7.1,0.98,10.44
                      c-12.17,27.09-32.32,50.89-58.21,65.73c-15.7,9.13-33.09,15.15-50.88,18.61c-25.03,4.93-51.15,5.78-76.09-0.14
                      c-34.52-7.88-65.61-28.23-87.98-55.5c-27.9-33.75-43.16-77.3-43.9-120.97c-0.3-39.35,9.27-79.58,31.46-112.46
                      c19.35-28.91,48.26-50.97,80.8-63.06C1990.64,319.63,2005.53,316.09,2020.62,314.29z"/>
                  </g>
                  <g>
                    <g>
                      <path class="st5" d="M178.9,305.04c11.96-5.19,25.21-6.02,38.08-5.81c21.33,0,42.65,0,63.97,0c14.44-0.13,29.21,0.13,43.05,4.7
                        c18.32,5.93,32.58,19.37,47.49,30.93c8.24,6.79,17.08,12.91,24.47,20.68c11.9,11.74,19.47,27.46,22.17,43.9
                        c2.48,14.55,2.43,29.37,2.4,44.09c-0.01,16.34,0.02,32.68-0.02,49.02c-0.43,10.05-0.44,20.52-4.57,29.89
                        c-2.48,5.83-7.51,10.27-13.39,12.49c-9.09,3.44-18.96,3.76-28.57,3.85c-72.49-0.01-144.97-0.01-217.46,0
                        c0.08,8.08-0.11,16.16,0.08,24.24c1.77,11.47,11.22,19.14,18.49,27.34c5.3,5.36,9.74,11.93,16.67,15.38
                        c6.79,3.7,14.57,4.97,22.19,5.64c10.66,0.82,21.36,0.55,32.04,0.59c44.33,0.01,88.66-0.02,132.98,0.02
                        c11.35,0.48,23.64,2.29,32.44,10.1c8.02,7.25,10.02,18.94,8.76,29.24c-0.84,8.07-4.96,15.92-11.77,20.5
                        c-9.72,6.66-21.9,7.89-33.36,8.2c-57.03,0-114.06,0-171.1,0c-9.05-0.32-18.3-0.32-27.01-3.14c-10.41-3.2-19.16-10.04-27.18-17.17
                        c-10.91-9.74-22.15-19.12-32.82-29.12c-9.36-8.93-18.14-19-22.82-31.25c-5.7-14.54-5.85-30.41-5.64-45.8c0-44.36,0-88.71,0-133.07
                        c0.32-11.14,1.32-22.39,4.7-33.07c2.98-9.59,8.14-18.42,14.66-26.03c8.03-9.4,17.89-16.92,27.18-24.99
                        C148.72,324.77,162.12,312.11,178.9,305.04z M193.01,375.57c-8.99,6.67-18.28,12.96-27.02,19.96c-7.13,5.69-9.38,15.21-9.46,23.93
                        c0,17.09,0,34.18,0,51.27c65.31,0,130.63-0.01,195.94,0c0-15.76,0.01-31.51,0-47.27c-0.04-8.41-0.97-17.79-7.35-23.98
                        c-6.97-6.45-14.33-12.47-21.46-18.74c-4.05-3.33-7.68-7.35-12.58-9.45c-6.59-3.01-13.92-3.83-21.08-4.02
                        c-23.33,0.02-46.66-0.02-69.99,0.02C210.48,367.43,200.71,369.71,193.01,375.57z"/>
                    </g>
                    <path class="st5" d="M656.54,300.32c12.77-1.47,25.64-1.03,38.47-1.09c31.98,0,63.96,0,95.94,0c13.16-0.15,27.2-0.25,39,6.42
                      c7.36,4.03,12.26,11.69,13.51,19.92c1.3,8.99,0.74,18.96-4.64,26.63c-4.54,6.78-12.24,10.68-19.94,12.68
                      c-10.06,2.62-20.54,2.43-30.84,2.39c-33.03,0.01-66.05,0-99.07,0c-7.5,0.14-15.19-0.69-22.46,1.61
                      c-15.76,4.34-27.89,15.84-40.04,26.13c-10.83,9.07-21.52,18.3-32.43,27.27c-7.42,5.9-13.95,14.19-14.02,24.1
                      c-0.06,28.04,0.01,56.08-0.03,84.12c-0.06,4.79,0.76,9.71,3.14,13.93c3.68,6.72,9.83,11.55,15.67,16.31
                      c13.75,11.57,27.44,23.22,41.2,34.77c10.8,8.74,23.72,16.17,37.97,16.44c41.34,0.06,82.68-0.01,124.03,0.03
                      c11.81,0.49,24.67,2.57,33.59,11.02c8.29,8.09,9.7,20.75,7.64,31.64c-1.38,7.87-6.37,14.98-13.36,18.87
                      c-9.33,5.31-20.35,6.18-30.86,6.51c-38.35,0.02-76.71,0-115.06,0.02c-16.98-0.29-34.59-0.22-50.51-6.99
                      c-18.74-7.82-33.47-22.21-49.03-34.8c-14.63-12.45-29.91-24.17-44-37.25c-8.15-8.08-15.54-17.18-20.21-27.75
                      c-7.03-15.55-8.21-32.95-8.2-49.8c0-19.97,0-39.95,0-59.92c-0.18-18.89,0.05-38.48,7.54-56.16c6.45-15.43,18.36-27.73,30.99-38.33
                      c16.94-14.12,33.92-28.19,50.86-42.29c11.61-9.64,24.22-18.64,38.79-23.13C645.49,301.94,651.01,300.97,656.54,300.32z"/>
                    <g>
                      <path class="st5" d="M1050.61,300.35c17.08-1.92,34.28-0.84,51.42-1.12c23.94,0.37,48.55-1.91,71.71,5.55
                        c20.31,6.54,36.62,20.87,52.84,34.13c13.44,11.11,27.06,23.27,34.01,39.67c7.35,17.31,6.93,36.5,7.19,54.95
                        c-0.01,29.3,0,58.61-0.01,87.93c-0.03,14.65,0.19,29.32-0.43,43.97c-0.69,12.13-2.69,24.39-7.89,35.47
                        c-7.65,16.65-21.57,29.18-35.14,41c-14.06,11.76-28.27,24.03-45.42,31.07c-18.32,7.37-38.44,6.97-57.84,7.06
                        c-16.68,0-33.36,0-50.03,0c-14.41-0.34-29.11-0.84-42.86-5.61c-16.23-5.56-29.81-16.46-42.93-27.17
                        c-17.48-14.75-36.29-30.33-44.08-52.63c-4.93-13.78-5.59-28.61-5.69-43.11c0.02-40,0-79.99,0.01-119.99
                        c0.05-16.47,0.1-33.4,5.63-49.12c5.05-14.67,15.81-26.39,27.24-36.47c9.93-8.49,19.95-16.89,30.45-24.66
                        C1013.77,309.76,1031.73,302.09,1050.61,300.35z M1060.58,368.33c-10.53,1.65-20,7.11-28.14,13.79
                        c-7.96,6.58-15.86,13.46-22.05,21.78c-4.86,6.45-7.01,14.56-6.86,22.57c0,42.33-0.02,84.66,0.01,126.99
                        c-0.05,7.71,2.18,15.45,6.81,21.67c6.87,9.4,15.92,16.92,24.99,24.1c9.28,7.37,20.75,11.95,32.63,12.44
                        c14.66,0.64,29.35,0.14,44.03,0.3c12.69-0.21,25.76,1.01,38.02-3.02c9.27-2.91,17.17-8.85,24.47-15.08
                        c6.95-5.99,13.9-12.18,19.1-19.81c3.73-5.44,5.86-11.98,5.88-18.58c0-44.01,0-88.02,0-132.03c-0.01-6.87-2.46-13.57-6.4-19.13
                        c-5.43-7.71-12.61-13.95-19.72-20.05c-8.18-7.02-17.5-13.24-28.21-15.44c-8.88-2.1-18.04-1.47-27.07-1.56c-9.03,0-18.06,0-27.09,0
                        C1080.85,367.53,1070.61,366.54,1060.58,368.33z"/>
                    </g>
                  </g>
                  <g>
                    <g>
                      <path class="st4" d="M1768.45,311.6c-2.9,1.53-5.47,2.25-7.83,2.25c-4.58,0-8.41-2.72-12.38-7.67
                        c-59.58-74.29-123.3-103.95-170.76-103.95c-35.01,0-74.93,10.97-74.93,60.27c0,43.19,56.35,66.09,109.87,81.63
                        c107.22,31.14,218.46,67.02,218.46,172.38c0,92.08-74.78,160.04-203.44,160.04c-40.4,0-80.32-8.99-114.46-25.64
                        c-3.43-1.64-6.26-2.39-8.5-2.39c-6.21,0-7.87,5.8-5.06,14.74c0.99,3.21,1.52,5.95,1.52,8.23c0,5.66-3.31,8.37-11.17,7.88h-35.35
                        c-8.22,0-13.6-2.8-17.48-9.81l-84.97-158.94c-1.65-3.07-2.48-5.94-2.48-8.57c0-4.64,2.59-8.57,7.9-11.64l30.51-17.68
                        c3-1.74,5.84-2.6,8.47-2.6c4.66,0,8.65,2.7,11.75,8.02c63.43,96.93,142.83,142.74,223.38,142.74c60.79,0,94.91-31.23,94.91-73.12
                        c0-72.31-74.44-82.45-149.48-104.81c-161-47.96-185.42-115.55-185.42-170.04c0-78.41,68.89-126.94,177.04-126.94
                        c51.5,0,102.75,22.07,119.9,32.03c1.78,1.04,3.23,1.5,4.38,1.5c5.34,0,4.44-10.04,1.36-20.71c-0.7-2.43-1.06-4.63-1.06-6.59
                        c0-6.61,4.05-10.36,12.47-10.3h25.69c8.52,0.01,13.9,3.69,17.02,11.61l49.39,125.33c1.5,3.81,2.49,7.01,2.49,9.81
                        c0,4.13-2.14,7.37-7.9,10.41L1768.45,311.6z"/>
                      <path class="st4" d="M2301.91,628.97c6.83,0,10.5,3.67,10.5,10.5v21c0,6.83-3.67,10.5-10.5,10.5h-189.93
                        c-6.83,0-10.5-3.67-10.5-10.5v-21c0-6.83,3.67-10.5,10.81-10.5c26.51,0,37.46-28.52,36.78-66.56V457.03
                        c0-38.12,3.24-83.33-50.48-83.33c-34.71,0-73.07,30.12-85.14,59.65v129.07c0,38.04,17.24,66.56,51.46,66.56h1.4
                        c6.69,0.08,10.3,3.75,10.3,10.5v21c0,6.83-3.68,10.5-10.5,10.5h-203.54c-6.83,0-10.5-3.67-10.5-10.5v-21
                        c0-6.83,3.67-10.5,10.5-10.5h1.71c34.22,0,50.78-28.51,50.78-66.56v-87.98c0-37.51-2.75-76.33-41.38-80.55
                        c-6.91-0.76-8.43-4.23-8.22-9.04v-23.73c0-5.81,3.28-8.16,10.12-9.23c66.76-10.48,119.66-37.64,138.47-51.18
                        c1.08-0.78,2.04-1.67,3.12-1.67l1.65-0.01c0.9,0,1.1,0.09,0.96,1.13l-12.38,91.89c19.37-31.18,56.93-80.25,121.06-80.25
                        c100.07,0,118.83,68.19,118.99,135.13v115.49c0.06,38.04,17.24,66.56,51.46,66.56H2301.91z"/>
                      <path class="st4" d="M2665.42,541.45c0.87,33.33,6.8,64.62,41.25,68.38c6.91,0.76,8.43,4.24,8.22,9.04v23.73
                        c0,5.88-3.27,9.23-10.34,9.23c-68.7,0-97.33,12.93-128.7,26.84c-1.23,0.7-3.88,1.4-5.92,1.4h-1.65c-0.9,0-1.09-0.7-0.96-2.1
                        l8.11-62.39c-7.61,18.73-34.95,64.49-106.93,64.49c-63.13,0-155.11-49.26-155.11-184.67c0-129.65,78.83-183.22,163.45-183.22
                        c45.65,0,84.33,14.13,113.64,40.64c38.97-16.22,54.97-28.97,69.22-39.23c1.08-0.78,2.04-1.66,3.12-1.67l1.64-0.01
                        c0.9,0,0.96,0.08,0.96,1.13V541.45z M2567.65,431.59c-5.42-28.19-22.92-72.89-78.12-72.89c-67.72,0-86.1,56.13-86.1,114.06
                        c0,89.7,39.43,145.54,96.77,145.54c51.92,0,67.44-46.11,67.44-46.11V431.59z"/>
                      <path class="st4" d="M2866.96,375.57c7.61-18.73,34.94-64.49,106.92-64.49c63.12,0,155.11,49.26,155.11,184.67
                        c0,129.65-78.83,183.62-163.45,183.62c-35.33,0-66.21-11.34-90.9-32.73v55.83c0,37.8,17.24,66.5,51.46,66.5
                        c6.83,0,10.5,3.5,10.5,10.5v21c0,7-3.67,10.5-10.5,10.5h-200.43c-6.83,0-10.5-3.5-10.5-10.5v-21c0-7,3.67-10.5,11-10.5
                        c34.22,0,51.46-28.7,50.78-66.5l0.13-13.3v-227.3c0.02-37.52-2.75-76.33-41.38-80.56c-6.91-0.76-8.43-4.23-8.22-9.04v-23.73
                        c0-5.88,3.27-9.23,10.33-9.23c68.71,0,97.08-13.15,128.45-26.84c1.23-0.7,3.88-1.4,5.92-1.4h1.64c0.9,0,1.13,0.71,0.96,2.1
                        L2866.96,375.57z M2874.68,546.65c5.19,43.49,31.63,87.21,78.18,87.21c67.71,0,86.09-57.53,86.09-115.46
                        c0-89.71-39.43-145.54-96.77-145.54c-51.92,0-67.44,46.12-67.49,46.12V546.65z"/>
                    </g>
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
        const item = {...exports[index]};
        if (done[item.stationID]) {
          if (done[item.stationID][item.dir]) {
            continue;
          } else {
            done[item.stationID][item.dir] = true;
          }
        } else {
          done[item.stationID] = { [item.dir]: true };
        }
        if (!maps[item.stationID] || maps[item.stationID] === undefined) {
          const station = stationData.find((station) => station.stationID === item.stationID);
          setCurMapCoord([station.stationLat, station.stationLng]);
          mapRef.current.fitToCoordinates([{ latitude: station.stationLat, longitude: station.stationLng }], {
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
              latitude: station.stationLat,
              longitude: station.stationLng,
              latitudeDelta: 0.001,
              longitudeDelta: 0.001,
            },
            quality: 1, // image quality: 0..1 (only relevant for jpg, default: 1)
            result: 'base64', // result types: 'file', 'base64' (default: 'file')
          });

          // console.log(screenshot)

          maps[item.stationID] = screenshot;
          item.map = screenshot;
        } else {
          console.log("OBJECT MAP", maps[item.stationID])
          item.map = maps[item.stationID];
        }
        let lastDate = 0;
        let curImages = images.filter(
          (image) =>
            image.stationID === item.stationID &&
            image.dir === item.dir &&
            exports.some((i) => i.stationID === image.stationID && i.dir === image.dir && i.date === image.date)
        );
        for (const image of curImages) {
          //const maxYear = parseInt(image.date.replace(/-/g, '').substr(0, 4));
          const maxYear = image.date
          if (maxYear > lastDate) lastDate = maxYear;

          // try {
          //   await Image.getSize(image.image, async (width, height) => {
          //     const result = await Compressor.compress(image.image, {
          //       compressionMethod: 'manual',
          //       quality: 0.3,
          //     });
          //     image.image = result;
          //   });
          // } catch (err) {
          //   console.log(err)
          // }

        }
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

      const html = await joinTables(tables);
      const { uri } = await Print.printToFileAsync({
        html: html,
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
      };

      const handleExport = async () => {
        await shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
        setShowMainNav(true);
      };
      setCurMapCoord(null);
      preview ? handlePreview() : await handleExport();
      dispatch(stopBuffering());
    } catch (error) {
      dispatch(stopBuffering());
      console.error(error);
    }
  };


  function constrainImageDimensions(imageWidth, imageHeight, maxWidth, maxHeight) {
    let ratio = Math.min(maxWidth / imageWidth, maxHeight / imageHeight);

    return {
      width: Math.round(imageWidth * ratio),
      height: Math.round(imageHeight * ratio),
    };
  }


  const clearFilters = () => {
    setSelectedDate(null);
    setSelectedDirs([]);
    setSelectedStations([]);
    setFilteredImages(images);
    setOriginalFilters(null);
    setMaxNum(8)
    setFilterState('');
  };

  const restoreFilters = () => {
    if (originaFilters) {
      setSelectedDate(originaFilters.date);
      setSelectedDirs(originaFilters.dirs);
      setSelectedStations(originaFilters.stations);
    }
  };

  const applyFilters = () => {
    let newImages = images;
    if (selectedDate) {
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
  const openDate = () => {
    if (filterState === 'date') {
      setFilterState('');
    } else {
      setFilterState('date');
    }
  };
  const openDir = () => {
    if (filterState === 'dir') {
      setFilterState('');
    } else {
      setFilterState('dir');
    }
  };
  const openStation = () => {
    if (filterState === 'station') {
      setFilterState('');
    } else {
      setFilterState('station');
    }
  };

  const setDate = (date) => {
    setSelectedDate(JSON.stringify(date).substring(1, 11));
  };

  const setDirs = (dir) => {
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
      
    
    
    
    
// HANDLERS
  const handleCheck = async (date, dir, stationID) => {
    const img = filteredImages.find((image) => image.date === date && image.dir === dir && image.stationID === stationID);
    const station = stationData.find((station) => station.stationID === stationID)
    if (exports.length >= 500) return;
    let newExports = exports;
    if (
      exports.some((item) => item.dir === dir && item.date === date && item.stationID === stationID)
    ) {
      newExports = exports.filter(
        (station) => station.stationID !== stationID || station.dir !== dir || station.date !== date
      );
    } else {
      newExports = [
        ...newExports,
        {
          stationID: station.stationID,
          stationName: station.stationName,
          dir: dir,
          date: date,
          stationLat: station.stationLat,
          stationLng: station.stationLng,
          data: img,
        },
      ];
    }
    //setExports(newExports);
    dispatch(replaceExports(newExports));
  };

  const handleCheckAll = () => {
    let newExports = [];
    for (const image of filteredImages) {
      const station = stationData.find((station) => station.stationID === image.stationID);
      if (!image || !image.stationID || !station) continue;
      if (exports.length === filteredImages.length) {
        newExports = [];
      } else {
        newExports = [
          ...newExports,
          {
            stationID: station.stationID,
            stationName: station.stationName,
            dir: image.dir,
            date: image.date,
            stationLat: station.stationLat,
            stationLng: station.stationLng,
            data: image,
          },
        ];
      }
    }
    //setExports(newExports);
    dispatch(replaceExports(newExports));
  };


const styles = StyleSheet.create({
  headerText: {
    color: '#F1F1F1',
    fontSize: getResponsiveHeight(16),
    fontFamily: 'Poppins-SemiBold',
  },

  popup: {
    backgroundColor: '#171717',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  italicText: {
    fontSize: getResponsiveHeight(12),
    fontFamily: 'Poppins-Italic',
    color: '#ededed',
  },

  semiBold: {
    fontSize: getResponsiveHeight(14),
    color: '#ededed',
    fontFamily: 'Poppins-SemiBold',
  },

  medium: {
    fontSize: getResponsiveHeight(13),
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
    height: getResponsiveHeight(48),
  },

  blueButton: {
    backgroundColor: '#76b1cc',
    borderRadius: 99,
    height: getResponsiveHeight(48),
  },

  buttonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(16),
    color: '#f1f1f1',
  },

  disabledText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(16),
    color: '#b1b1b1',
  }, 
})   
    
        return {
          //exports, setExports,
          exports,
          pdfUri, setPdfUri,
          showFilter, setShowFilter,
          filterState, setFilterState,
          selectedDate, setSelectedDate,
          selectedDirs, setSelectedDirs,
          selectedStations, setSelectedStations,
          filteredImages, setFilteredImages,
          originaFilters, setOriginalFilters,
          curMapCoord, setCurMapCoord,
          exportState, setExportState,
          showExportPopup, setShowExportPopup,
          filterTotalState, setFilterTotalState,
          logoSize, setLogoSize,
          maxNum, setMaxNum,



          canvasRef,
          mapRef,



          dirMap,
          directions,



          print,
          constrainImageDimensions,
          clearFilters,
          restoreFilters,
          applyFilters,
          openDate,
          openDir,
          openStation,
          setDate,
          setDirs,
          setStations,



          handleCheck,
          handleCheckAll,



          styles,
          stationButtonStyle,
          dirButtonStyle,
        }
    }
    
    export default useExportHelpers;