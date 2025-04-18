import { Keyboard, Pressable, Text, TouchableOpacity, View } from "react-native"
import useCanvasHelpers from "./useCanvasHelpers"
import { GestureDetector, GestureHandlerRootView, TextInput } from "react-native-gesture-handler"
import { useUniversalState } from "../../../Context"
import Animated, { FadeIn, FadeOut, SlideInDown, SlideInLeft, SlideOutDown, ZoomOutDown } from 'react-native-reanimated';
import EcoLeave from '../../assets/icons/EcoLeave.svg'
import EcoX from '../../assets/icons/EcoX.svg'
import EcoArrow from '../../assets/icons/EcoArrow.svg'
import EcoUndo from '../../assets/icons/EcoUndo.svg'
import EcoRedo from '../../assets/icons/EcoRedo.svg'
import EcoComment from '../../assets/icons/EcoComment.svg'
import EcoSave from '../../assets/icons/EcoSave.svg'
import EcoMore from '../../assets/icons/EcoMore.svg'
import EcoPlus from '../../assets/icons/EcoPlus.svg'
import EcoTextIcon from '../../assets/icons/EcoTextIcon.svg'
import CanvasElements from '../../assets/icons/CanvasElements.svg'
import EcoPage from '../../assets/icons/EcoPage.svg'
import { useGlobalState } from "../../Context"
import Components from "./popups/Components"
import LeaveDoc from "./popups/LeaveDoc"
import TextComponent from "./elements/Text"
import Page from "./popups/Page"
import Preview from "./pages/Preview/Preview"
import Home from "./pages/Home"
import TextTools from "./tools/TextTools"
import TextInputComponent from "./elements/TextInput"
import TableComponent from "./elements/Table"
import TableTools from "./tools/TableTools/TableTools"
import CheckboxTools from "./tools/CheckboxTools"
import RadioTools from "./tools/RadioTools"
import ViewShot from "react-native-view-shot"
import HorizontalLine from "./elements/HorizontalLine"
import Timestamp from "./elements/Timestamp"
import Signature from "./elements/Signature"
import Slider from "./elements/Slider"
import Address from "./elements/Address"
import Precipitation from "./elements/Precipitation"
import CloudCover from "./elements/CloudCover"
import Humidity from './elements/Humidity'
import Temperature from "./elements/Temperature"
import WindSpeed from "./elements/WindSpeed"
import WindDirection from "./elements/WindDirection"
import Map from "./elements/Map"
import Date from "./elements/Date"
import Radio from "./elements/Radio"
import LongitudeLatitude from "./elements/LongitudeLatitude"
import VerticalLine from "./elements/VerticalLine"
import Checkbox from "./elements/Checkbox"
import DeleteComponent from "./popups/DeleteComponent"
import MultiLineTextInput from "./elements/MultiLineTextInput.js"
import ImageComponent from "./elements/Image"
import ConsumerImage from "./elements/ConsumerImage"
import Drawing from "./elements/Drawing"
import WildlifeSearch from "./elements/WildlifeSearch"
import SvgButton from "../../../ecoUI/SvgButton.js"
import { replacePopupMsg, triggerPopupMsgClear } from "../../../slices/globalValuesSlice.js"
import { useDispatch } from "react-redux"
import EcoButton from "../../../ecoUI/EcoButton.js"
import PageControl from "./popups/PageControl.js"
import EditTable from "./tools/TableTools/popups/EditTable.js";
import UnsortedWarning from "./popups/UnsortedWarning.js";
import NameUnsortedDoc from "./popups/NameUnsortedDoc.js";
import Picker from "../../../universalComponents/Picker.js";
import PageComponents from "./popups/PageComponents.js";
import PageNumber from "./elements/PageNumber.js";
// import PlantSearch from "./elements/PlantSearch"


const Canvas = ({useCreateHelpers, helpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    docsCreateType,
  } = useUniversalState()
  
  const {
    elements,
    setShowLeaving,
    docInfo,
    showPreviewMode, setShowPreviewMode,
  } = useGlobalState()
  
  const {
    setShowModal,
    showModal,
    setShowDocs
  } = useCreateHelpers


  const { 
    showComponentsSlideup, setShowComponentsSlideup,
    showPageSlideup, setShowPageSlideup,
    invalid, setInvalid,
    moving, setMoving,
    selected, setSelected,
    areaSize, setAreaSize,
    showDeleteComponent, setShowDeleteComponent,
    editingTable,
    showLeaveDoc, setShowLeaveDoc,
    focused, setFocused,
    canvasPage, setCanvasPage,
    showPageControl, setShowPageControl,
    tabletNavOpened, setTabletNavOpened,
    selectedPage, setSelectedPage,
    showSetTable,
    showUnsortedWarning, setShowUnsortedWarning,
    showAssignUnsorted, setShowAssignUnsorted,
		showProjectPicker, setShowProjectPicker,
		selectedProject, setSelectedProject,
    showCanvasContent, setShowCanvasContent,  
		unsortedName,
		cameFromSave,
		allProjectNames,
    showPageComponents, setShowPageComponents,



    screenshotRefs,
    undo,
    redo,




    dragX,
    dragY,
    initialScale,
    initialZoomX,
    initialZoomY,




    canvasHeight,
    canvasWidth,
    dragStyles,
    zoomStyles,
    verticalMarginStyles,
    horizontalMarginStyles,
    xSnapLeftStyles,
    xSnapRightStyles,
    ySnapTopStyles,
    ySnapBottomStyles,
    pageStyle,




    drag,
    gestures,




    handleAddElement,
    handleDropElement,
    handleOpenPreview,
    handleLeaveCanvas,
    handleUnselectElement,
    handleOpenPageControl,
    handleBack,



    styles,
    handleSave,
    handleUndo,
    handleRedo
  } = helpers

  const dispatch = useDispatch()

  const returnPages = () => {
    const pages = Array(docInfo.pages + 1).fill(0).map((_, index) => {
      return (
        <Pressable
            disabled={focused}
            onPress={() => !editingTable && handleUnselectElement()}
            style={{
              height: isTablet ? '100%' : getResponsiveHeight(570),
              width: isTablet ? deviceWidth : deviceWidth,
              //backgroundColor: 'red',
            }} 
            onLayout={(event) => {
                const {width, height} = event.nativeEvent.layout;
                setAreaSize({width: width, height: height});
              }
            }
          >
            <Animated.View
              ref={(el) => {screenshotRefs.current[index] = el}}
              style={canvasPage === index ? [{
                height: docInfo.height,
                width: docInfo.width,
                backgroundColor: "white",
                position: "absolute",
                top: 0,
                left: 0,
                paddingHorizontal: getResponsiveWidth(16),
                marginTop: isTablet ? getResponsiveTabletHeight(400) : getResponsiveHeight(0),
                transform: [
                  {scale: initialScale},
                  {translateY: initialZoomY},
                  {translateX: initialZoomX},
                ]
              }, zoomStyles] : {
                height: docInfo.height,
                width: docInfo.width,
                backgroundColor: "white",
                position: "relative",
                paddingHorizontal: getResponsiveWidth(16),
                marginTop: isTablet ? getResponsiveTabletHeight(400) : getResponsiveHeight(0),
                transform: [
                  {scale: initialScale},
                  {translateY: initialZoomY},
                  {translateX: initialZoomX},
                ]
              }}
            >
              {selected && <><Animated.View style={[xSnapLeftStyles]} />
              <Animated.View style={[xSnapRightStyles]} />
              <Animated.View style={[ySnapTopStyles]} />
              <Animated.View style={[ySnapBottomStyles]} />
              <Animated.View style={[verticalMarginStyles]} />
              <Animated.View style={[horizontalMarginStyles]} /></>}
              {
                elements.filter(i => (!i.cellID || i.cellID === undefined) && (i.page === index)).map((element, index) => {
                  if (element.elementType === "text") {
                    return (
                      <TextComponent
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "pageNumber") {
                    return (
                      <PageNumber
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "singleLineText") {
                    return (
                      <TextInputComponent
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "table") {
                    return (
                      <TableComponent
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "wildlifeSearch") {
                    return (
                      <WildlifeSearch
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  // if (element.elementType === "plantSearch") {
                  //   return (
                  //     <PlantSearch
                  //       index={index}
                  //       element={element}
                  //       useCanvasHelpers={helpers}
                  //     />
                  //   )
                  // }
                  if (element.elementType === "slider") {
                    return (
                      <Slider
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "signature") {
                    return (
                      <Signature
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "horizontalLine") {
                    return (
                      <HorizontalLine
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "verticalLine") {
                    return (
                      <VerticalLine
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "checkBox") {
                    return (
                      <Checkbox
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "multiLineText") {
                    return (
                      <MultiLineTextInput
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "radio") {
                    return (
                      <Radio
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "image") {
                    return (
                      <ImageComponent
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "consumerImage") {
                    return (
                      <ConsumerImage
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "drawing") {
                    return (
                      <Drawing
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "timestamp") {
                    return (
                      <Timestamp 
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "temperature") {
                    return (
                      <Temperature 
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                  if (element.elementType === "date") {
                    return (
                      <Date
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "precipitation") {
                    return (
                      <Precipitation
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "humidity") {
                    return (
                      <Humidity
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "cloudCover") {
                    return (
                      <CloudCover
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "map") {
                    return (
                      <Map
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "windSpeed") {
                    return (
                      <WindSpeed
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "windDirection") {
                    return (
                      <WindDirection
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === "address") {
                    return (
                      <Address
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    ) 
                  }
                  if (element.elementType === 'longitudeLatitude') {
                    return (
                      <LongitudeLatitude
                        index={index}
                        element={element}
                        useCanvasHelpers={helpers}
                      />
                    )
                  }
                })
              }
            </Animated.View>
          </Pressable>
      )
    })
    return pages
  }

  return (
    <>
      <GestureHandlerRootView 
        style={{
          height: deviceHeight,
          width: deviceWidth,
          position: 'absolute',
          top: 0,
          left: 0,
          backgroundColor: '#171717',
        }}
      >
        {!isTablet && !showPageControl &&
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: isTablet ? getResponsiveTabletHeight(56) : getResponsiveHeight(75),
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(24): getResponsiveWidth(16),
              justifyContent: 'space-between',
            }}
          >
          <SvgButton 
            onPress={() => {
              handleUnselectElement()
              undo.current.length > 0 ? setShowLeaveDoc(true) : handleBack()
            }}
          >
            <EcoArrow height={getResponsiveHeight(20)} width={getResponsiveHeight(20)} />
          </SvgButton>
          {/* <TouchableOpacity
            onPress={() => {if (canvasPage > 0) setCanvasPage(prev => prev - 1)}}
          >
            <Text style={{color: "white"}}>prev</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {if (canvasPage < docInfo.pages) setCanvasPage(prev => prev + 1)}}
          >
            <Text style={{color: "white"}}>Next</Text>
          </TouchableOpacity> */}
          <View style={{
            alignItems: 'center',
            flexDirection: 'row',
          }}>
            <SvgButton
              hitSlop={getResponsiveHeight(10)}
              onPress={() => handleUndo()}
            >
              <EcoUndo width={getResponsiveWidth(22)} height={getResponsiveHeight(18)}/>
            </SvgButton>
            <SvgButton
              hitSlop={getResponsiveHeight(10)}
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleRedo()}
            >
              <EcoRedo width={getResponsiveWidth(22)} height={getResponsiveHeight(18)}/>
            </SvgButton>
            {/* <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
            >
              <EcoComment width={getResponsiveWidth(18)} height={getResponsiveHeight(18)}/>
            </TouchableOpacity> */}
            <SvgButton
              hitSlop={getResponsiveHeight(10)}
              disabled={undo.current.length === 0}
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => docsCreateType ? handleBack(true) : handleSave()}
            >
              <EcoSave 
                width={getResponsiveWidth(18)} 
                height={getResponsiveHeight(18)}
                stroke={undo.current.length === 0 ? '#727272' : '#93DDFF'}
              />
            </SvgButton>
            <SvgButton
              hitSlop={getResponsiveHeight(10)}
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => {
                setFocused(false);
                setShowModal(true);
              }}
            >
              <EcoMore width={getResponsiveWidth(5)} height={getResponsiveHeight(22)}/>
            </SvgButton>
          </View>
        </View>
        }
        <View
          style={{
            width: "100%",
            marginTop: isTablet ?  getResponsiveTabletHeight(32) : getResponsiveHeight(57),
            flexDirection: 'row',
            justifyContent: isTablet ? 'space-between' : 'flex-end',
            paddingHorizontal: getResponsiveTabletWidth(24),
          }}
        >
          {isTablet && !showPageControl &&
            <SvgButton 
              onPress={() => {
                handleUnselectElement()
                undo.current.length > 0 ? setShowLeaveDoc(true) : handleLeaveCanvas()
              }}
            >
              <EcoArrow 
                height={isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(20)} 
                width={isTablet ?  getResponsiveTabletWidth(20) : getResponsiveHeight(20)} 
              />
            </SvgButton>
          }

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <Text
              style={{
                color: "#93DDFF",
                fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13),
                fontFamily: 'Poppins-SemiBold',
              }}
            >
              Preview Mode
            </Text>
            <TouchableOpacity 
              hitSlop={getResponsiveHeight(10)}
              style={{
                marginLeft: isTablet ? getResponsiveTabletWidth(12) : getResponsiveWidth(12),
              }}
              onPress={() => {
                handleOpenPreview()
                dispatch(replacePopupMsg({ message: `Switched to preview mode.`, success: true }));
                dispatch(triggerPopupMsgClear())
              }}
            >
              <View
                style={{
                  borderRadius: 50,
                  width: isTablet ? getResponsiveTabletWidth(34) : getResponsiveWidth(28),
                  height: isTablet ? getResponsiveTabletHeight(19) : getResponsiveHeight(16),
                  paddingHorizontal: isTablet ? getResponsiveTabletWidth(4) : getResponsiveWidth(2),
                  justifyContent: 'center',
                  alignItems: 'flex-start',
                  borderWidth: isTablet ? 2.5 : 2,
                  borderColor: "#F1F1F1",
                }}
              >
                <View 
                  style={{
                    height: isTablet ? getResponsiveTabletHeight(10) : getResponsiveHeight(8),
                    width: isTablet ? getResponsiveTabletHeight(10) : getResponsiveWidth(8),
                    borderRadius: 50,
                    borderWidth: isTablet ? 2.5 : 2,
                    borderColor: "#F1F1F1",
                  }}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      {
        showPageControl && <PageControl useCanvasHelpers={helpers}/>
      }

        <GestureDetector gesture={gestures}>
          <View
            style={{
              height: isTablet ? '100%' : getResponsiveHeight(570),
              width: isTablet ? '100%' : "100%",
              marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
              overflow: "hidden",
              alignItems: "center",
              justifyContent: isTablet ? 'center' : 'flex-end',
              paddingTop: isTablet ? getResponsiveTabletHeight(298) : getResponsiveHeight(0),
            }}
          >
            <Animated.View
              style={[{
                position: 'absolute',
                top: 0,
                height: isTablet ? '100%' : getResponsiveHeight(570),
              }, pageStyle]}
            >
              {returnPages()}
            </Animated.View>
          </View>
        </GestureDetector>

        {isTablet && tabletNavOpened ? 
          <Animated.View 
          entering={SlideInLeft}
          exiting={ZoomOutDown}
          style={{
            // height: deviceHeight,
            // width: deviceWidth,
            position: 'absolute',
            top: getResponsiveTabletHeight(235),
            left: 0,
            zIndex: 100,
          }}>
            <View style={{
              borderRadius: 5, 
              backgroundColor: '#171717',
              paddingHorizontal: getResponsiveTabletWidth(16),
              paddingVertical: getResponsiveTabletHeight(24),
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center', 
              marginLeft: getResponsiveTabletWidth(32),
              borderWidth: 0.25, 
              borderColor: 'rgba(204,204,204,0.4)',
              width: getResponsiveTabletWidth(53),
            }}>
              <SvgButton
                hitSlop={getResponsiveHeight(10)}
                disabled={undo.current.length === 0}
                style={{
                  marginBottom: getResponsiveTabletWidth(32),
                }}
                onPress={() => handleSave()}
              >
                <EcoSave 
                  width={getResponsiveTabletWidth(23)} 
                  height={getResponsiveTabletHeight(25)}
                  stroke={undo.current.length === 0 ? '#727272' : '#93DDFF'}
                />
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(10)}
                onPress={() => handleUndo()}
                style={{
                  marginBottom: getResponsiveTabletWidth(32),
                }}
              >
                <EcoUndo width={getResponsiveTabletWidth(23)} height={getResponsiveTabletHeight(19)}/>
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(10)}
                style={{
                  marginBottom: getResponsiveTabletWidth(32),
                }}
                onPress={() => handleRedo()}
              >
                <EcoRedo width={getResponsiveTabletWidth(23)} height={getResponsiveTabletHeight(19)}/>
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(10)}
                onPress={() => {
                  setFocused(false);
                  setShowModal(true);
                }}
              >
                <EcoMore width={getResponsiveTabletWidth(6)} height={getResponsiveTabletHeight(26)}/>
              </SvgButton>
            </View>

            <View
            style={{
              borderRadius: 5, 
              backgroundColor: '#171717',
              paddingHorizontal: getResponsiveTabletWidth(8),
              paddingVertical: getResponsiveTabletHeight(24),
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center', 
              marginLeft: getResponsiveTabletWidth(24),
              borderWidth: 0.25, 
              borderColor: 'rgba(204,204,204,0.4)',
              marginTop: getResponsiveTabletHeight(20),
            }}>
              <TouchableOpacity
                onPress={() => setShowComponentsSlideup(true)}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <CanvasElements width={getResponsiveTabletWidth(24)} height={getResponsiveTabletHeight(21)} />
                <Text
                  style={{
                    fontSize: getResponsiveTabletHeight(12.5),
                    color: "#CCCCCC",
                    fontFamily: 'Poppins-SemiBold',
                    marginTop: getResponsiveTabletHeight(8),
                  }}
                >
                  Elements
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleAddElement("text")}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: getResponsiveTabletHeight(32),
                }}
              >
                <EcoTextIcon width={getResponsiveTabletHeight(18)} height={getResponsiveTabletHeight(18)} />
                <Text
                  style={{
                    fontSize: getResponsiveTabletHeight(12.5),
                    color: "#CCCCCC",
                    fontFamily: 'Poppins-SemiBold',
                    marginTop: getResponsiveTabletHeight(8),
                  }}
                >
                  Text
                </Text>
              </TouchableOpacity>
              {/* <TouchableOpacity
                onPress={() => setShowPageSlideup(true)}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: getResponsiveTabletHeight(32),
                }}
              >
                <EcoPlus width={getResponsiveTabletHeight(18)} height={getResponsiveTabletHeight(18)} />
                <Text
                  style={{
                    fontSize: getResponsiveTabletHeight(12.5),
                    color: "#CCCCCC",
                    fontFamily: 'Poppins-SemiBold',
                    marginTop: getResponsiveTabletHeight(8),
                  }}
                >
                  Insert
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleOpenPageControl()}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: getResponsiveTabletHeight(32),
                }}
              >
                <EcoPage width={getResponsiveTabletWidth(17)} height={getResponsiveTabletHeight(20)} />
                <Text
                  style={{
                    fontSize: getResponsiveTabletHeight(12.5),
                    color: "#CCCCCC",
                    fontFamily: 'Poppins-SemiBold',
                    marginTop: getResponsiveTabletHeight(8),
                  }}
                >
                  Pages
                </Text>
              </TouchableOpacity> */}
            </View>

            <TouchableOpacity 
              onPress={() => setTabletNavOpened(false)}
              style={{
                height: getResponsiveTabletHeight(46),
                width: getResponsiveTabletWidth(46),
                borderRadius: 50,
                backgroundColor: '#171717',
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 0.25, 
                borderColor: 'rgba(204,204,204,0.4)',
                marginTop: getResponsiveTabletHeight(20),
                marginLeft: getResponsiveTabletWidth(36),
              }}>
              <EcoX 
                width={getResponsiveTabletWidth(15)} 
                height={getResponsiveTabletHeight(15)} 
              />
            </TouchableOpacity>
          </Animated.View>
          :
          isTablet ?
            <View style={{
              position: 'absolute',
              top: getResponsiveTabletHeight(498),
              left: 0,
            }}>
              <TouchableOpacity 
                onPress={() => setTabletNavOpened(true)}
                style={{
                  backgroundColor: '#171717',
                  paddingHorizontal: getResponsiveTabletWidth(8),
                  paddingVertical: getResponsiveTabletHeight(60),
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderTopRightRadius: 9, 
                  borderBottomRightRadius: 9,
                  borderWidth: 1, 
                  borderColor: 'rgba(204,204,204,0.4)',
                  borderLeftWidth: 0,
                }}
              >
                <EcoArrow
                  width={getResponsiveTabletWidth(8)}
                  height={getResponsiveTabletHeight(17)}
                  style={{ transform: [{ rotate: '180deg' }] }}
                />
              </TouchableOpacity>
            </View>
          : 
          null
        }

        {!showModal && !isTablet && !showPageControl && <View
          style={{
            position: 'absolute',
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            width: "100%",
            backgroundColor: "#2A2A2A",
            height: getResponsiveHeight(88),
            paddingHorizontal: getResponsiveWidth(16),
            paddingBottom: getResponsiveHeight(8),
          }}
        >
          <TouchableOpacity
            onPress={() => setShowComponentsSlideup(true)}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CanvasElements width={getResponsiveWidth(24)} height={getResponsiveHeight(22)} />
            <Text
              style={{
                fontSize: getResponsiveWidth(12),
                color: "#CCCCCC",
                fontFamily: 'Poppins-SemiBold',
                marginTop: getResponsiveHeight(8),
              }}
            >
              Elements
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleAddElement("text")}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: getResponsiveWidth(40),
            }}
          >
            <EcoTextIcon width={getResponsiveHeight(19)} height={getResponsiveHeight(19)} />
            <Text
              style={{
                fontSize: getResponsiveWidth(12),
                color: "#CCCCCC",
                fontFamily: 'Poppins-SemiBold',
                marginTop: getResponsiveHeight(10),
              }}
            >
              Text
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowPageComponents(true)}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: getResponsiveWidth(40),
            }}
          >
            <EcoPlus width={getResponsiveHeight(19)} height={getResponsiveHeight(19)} />
            <Text
              style={{
                fontSize: getResponsiveWidth(12),
                color: "#CCCCCC",
                fontFamily: 'Poppins-SemiBold',
                marginTop: getResponsiveHeight(10),
              }}
            >
              Insert
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {setShowPageControl(true); setShowCanvasContent(false)}}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: getResponsiveWidth(40),
            }}
          >
            <EcoPage width={getResponsiveWidth(19)} height={getResponsiveHeight(22)} />
            <Text
              style={{
                fontSize: getResponsiveWidth(12),
                color: "#CCCCCC",
                fontFamily: 'Poppins-SemiBold',
                marginTop: getResponsiveHeight(8),
              }}
            >
              Pages
            </Text>
          </TouchableOpacity>
        </View>}
      </GestureHandlerRootView>
      {
        showAssignUnsorted && <NameUnsortedDoc useCanvasHelpers={helpers} />
      }
      {
        showUnsortedWarning && <UnsortedWarning useCanvasHelpers={helpers}/>
      }
      {
        showSetTable && <EditTable useCanvasHelpers={helpers}/>
      }
      {
        showComponentsSlideup && <Components useCanvasHelpers={helpers}/>
      }
      {
        showPageComponents && <PageComponents useCanvasHelpers={helpers}/>
      }
      {
        showLeaveDoc && <LeaveDoc useCanvasHelpers={helpers}/>
      }
      {
        showPageSlideup && <Page useCanvasHelpers={helpers}/>
      }
      {
        showPreviewMode && <Preview useCanvasHelpers={helpers} useCreateHelpers={useCreateHelpers}/>
      }
      {
        selected && (selected.elementType === "text" || selected.elementType === "pageNumber") && !showPageControl && <TextTools useCanvasHelpers={helpers}/> 
      }
      {
        selected && selected.elementType === "table" && !showPageControl && <TableTools useCanvasHelpers={helpers}/> 
      }
      {
        selected && selected.elementType === 'checkBox' && !showPageControl && <CheckboxTools useCanvasHelpers={helpers}/>
      }
      {
        selected && selected.elementType === 'radio' && !showPageControl && <RadioTools useCanvasHelpers={helpers}/>
      }
      {
        showDeleteComponent && <DeleteComponent useCanvasHelpers={helpers}/>
      }
			
      {showProjectPicker && 
        <Picker 
          name={`Select Project Location`}
          toggler={setShowProjectPicker}
          items={allProjectNames}
          selected={selectedProject}
          set={setSelectedProject}
          auto={true}
          //seems like the 'set' is the value of the obj rather than an obj?
        />
      }
      
    </>
  )
}

export default Canvas
