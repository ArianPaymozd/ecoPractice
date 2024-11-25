import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoUndo from "../../../assets/icons/EcoUndo.svg"
import EcoRedo from "../../../assets/icons/EcoRedo.svg"
import EcoPaintBrush from "../../../assets/icons/EcoPaintBrush.svg"
import EcoCheck from "../../../assets/icons/EcoCheck.svg"
import EcoTriangle from "../../../assets/icons/EcoTriangle.svg"
import EcoLargeArrow from "../../../assets/icons/EcoLargeArrow.svg"
import EcoHorizontalLine from "../../../assets/icons/EcoHorizontalLine.svg"
import Arrow from "./clipart/Arrow.svg"
import Circle from "./clipart/Circle.svg"
import Diamond from "./clipart/Diamond.svg"
import Flower from "./clipart/Flower.svg"
import Plant from "./clipart/Plant.svg"
import Rock from "./clipart/Rock.svg"
import Square from "./clipart/Square.svg"
import Tree from "./clipart/Tree.svg"
import Triangle from "./clipart/Triangle.svg"
import Line from "./clipart/Line.svg"
import EcoTextIcon from "../../../assets/icons/EcoTextIcon.svg"
import { useGlobalState } from "../../../Context"
import useDrawHelpers from "./useDrawHelpers"
import { LocalSvg, Path, Svg, SvgUri } from "react-native-svg"
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import React from "react"
import DimentionAdjusters from "./DimensionAdjusters"
import ColorPicker, { HueSlider, Panel1, Preview, PreviewText } from "reanimated-color-picker"
import SlideUp from "../../../../universalComponents/SlideUp"
import ColorPickerSlideup from "./popups/ColorPickerSlideup"
import ArtPicker from "./popups/ArtPicker"
import ShapePicker from "./popups/ShapePicker"
import TextClipart from "./clipart/TextClipart"

const DrawPage = ({useConsumeHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
  } = useUniversalState()

  const {
    docInfo,
    surveyInfo, setSurveyInfo,
    surveyElements, setSurveyElements,
    elements,
    setShowLeaving,



    
  } = useGlobalState()

  const {
    handleEditInput,
    handleSave,
    drawID
  } = useConsumeHelpers

  const helpers = useDrawHelpers(useConsumeHelpers)

  const {
    paths, setPaths,
    curPath, setCurPath,
    actionState,
    drawState, setDrawState,
    selectedClipArt,
    drawColor, setDrawColor,
    showColorPicker, setShowColorPicker,
    showWidthPicker, setShowWidthPicker,
    drawWidth, setDrawWidth,
    showArtPicker, setShowArtPicker,
    showShapePicker, setShowShapePicker,


    moving,


    clipArtProps,
    clipArtStyle,


    draw,



    handleFinishDrawing,
    handleUndo,
    handleRedo,
    handleAddClipart,
    handleSelectClipart,
    handleUnselect,
  } = helpers

  const drawElement = surveyElements.find(i => i.elementID === drawID)

  const AnimatedTouchableOpacity = Animated.createAnimatedComponent(Pressable)
  return (
    <>
      <GestureHandlerRootView
        style={{
          height: deviceHeight,
          width: deviceWidth,
          position: "absolute",
          top: 0,
          left: 0,
          backgroundColor: "#1E1E1E",
        }}
      >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: getResponsiveHeight(70),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <TouchableOpacity
          onPress={() => handleFinishDrawing()}
        >
          <EcoCheck stroke={"#93DDFF"} height={getResponsiveHeight(16)} width={getResponsiveWidth(22)} />
        </TouchableOpacity>
      </View>
        <TouchableOpacity
          style={{
            position: "absolute",
            right: getResponsiveWidth(61),
            top: getResponsiveHeight(70)
          }}
          onPress={() => handleUndo()}
        >
          <EcoUndo
            width={getResponsiveWidth(22)}
            height={getResponsiveHeight(22)}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            position: "absolute",
            right: getResponsiveWidth(17),
            top: getResponsiveHeight(70)
          }}
          onPress={() => handleRedo()}
        >
          <EcoRedo
            width={getResponsiveWidth(22)}
            height={getResponsiveHeight(22)}
          />
        </TouchableOpacity>
        {/* <Text
          style={{
            fontFamily: "Poppins-Medium",
            color: "#CCCCCC",
            fontSize: getResponsiveHeight(12),
            marginLeft: getResponsiveWidth(16),
            marginTop: getResponsiveHeight(53),
          }}
        >
          Draw a picture of the trees you see:
        </Text> */}

          <GestureDetector 
            gesture={draw}
          >
            <Pressable
              onPress={() => handleUnselect()}
              style={{
                width: getResponsiveWidth(358),
                height: getResponsiveHeight(drawElement.elementType !== "signature" ? 463 : 100),
                backgroundColor: "#F1F1F1",
                marginTop: getResponsiveHeight(drawElement.elementType === "signature" ? 280: 100),
                marginLeft: getResponsiveWidth(16),
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Svg height={getResponsiveHeight(drawElement.elementType !== "signature" ? 463 : 100)} width={getResponsiveWidth(358)}>
                {drawState === "draw" && <Path
                  d={curPath.path.join('')}
                  stroke={curPath.color}
                  fill={'transparent'}
                  strokeWidth={curPath.width}
                  strokeLinejoin={'round'}
                  strokeLinecap={'round'}
                />}

                {paths.length > 0 &&
                  paths.slice(0, actionState).filter(i => i.type === "draw").map((item, index) => (
                    <Path
                      key={`path-${index}`}
                      d={item.path}
                      stroke={item.color}
                      fill={'transparent'}
                      strokeWidth={item.width}
                      strokeLinejoin={'round'}
                      strokeLinecap={'round'}
                    />
                  ))
                }

              </Svg>
              {drawState === "text" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 40/50,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <TextClipart data={selectedClipArt} selected={true}  />
                </AnimatedTouchableOpacity>
              }
              {drawState === "arrow" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 40/50,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Arrow height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "circle" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 50/50,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Circle height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "diamond" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 50/50,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Diamond height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "flower" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 40/53,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Flower height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "plant" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 60/47,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Plant height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "rock" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 72/45,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Rock height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "square" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 50/50,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Square height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "tree" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 50/50,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Tree height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "triangle" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 46/40,
                    zIndex: 100,
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Triangle height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }
              {drawState === "line" && 
                <AnimatedTouchableOpacity
                  onPressIn={() => moving.value = true}
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    aspectRatio: 233/1,
                    zIndex: 100,
                    paddingVertical: getResponsiveWidth(10),
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers} />
                  <Line height={"100%"} width={"100%"} stroke={"black"} />
                </AnimatedTouchableOpacity>
              }

              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "text").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`text-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 40/50,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <TextClipart data={item} />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "arrow").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`arrow-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 40/50,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Arrow
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "circle").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`circle-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 50/50,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Circle
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "diamond").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`diamond-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 50/50,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Diamond
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "flower").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`flower-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 40/53,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Flower
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "plant").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`plant-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 60/47,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Plant
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "rock").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`rock-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 72/45,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Rock
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "square").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`square-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 50/50,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Square
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "tree").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`tree-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 50/50,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Tree
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "triangle").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    key={`triangle-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 46/40,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Triangle
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
              {paths.length > 0 &&
                paths.slice(0, actionState).filter(i => i.type === "line").map((item, index) => {
                  if (selectedClipArt?.id === item.id) return
                  return(
                  <TouchableOpacity
                    hitSlop={getResponsiveHeight(10)}
                    key={`line-${index}`}
                    onPress={() => handleSelectClipart(item)}
                    style={{
                      position: "absolute",
                      top: item.top,
                      left: item.left,
                      zIndex: item.index,
                      aspectRatio: 233/1,
                      width: item.width,
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
                  >
                    
                    <Line
                      height={"100%"}
                      width={"100%"}
                      stroke={"black"}
                    />
                  </TouchableOpacity>
                )})
              }
            </Pressable>
          </GestureDetector>
        {drawElement.elementType === "signature" ?
          <View/>  
          :
          <View
            style={{
              height: getResponsiveHeight(75),
              width: deviceWidth,
              position: "absolute",
              bottom: 0,
              left: 0,
              backgroundColor: "#2A2A2A",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {showWidthPicker && (
              <View 
                style={{
                  position: "absolute",
                  height: getResponsiveHeight(40),
                  width: getResponsiveWidth(114),
                  backgroundColor: "#3C3C3C",
                  top: getResponsiveHeight(-48),
                  left: getResponsiveWidth(28),
                  borderRadius: 7,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-evenly",
                }}
              >
                {[10, 7, 4].map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={`width-${index}`}
                      style={{
                        height: getResponsiveHeight(item * 2),
                        width: getResponsiveHeight(item * 2),
                        backgroundColor: drawWidth === item ? "#F1F1F1" : "#616161",
                        borderRadius: 50,
                      }}
                      onPress={() => {
                        setDrawWidth(item);
                      }}
                    />
                  )
                })}
                <View 
                  style={{
                    position: "absolute",
                    height: getResponsiveHeight(16),
                    width: getResponsiveHeight(16),
                    borderRadius: 50,
                    bottom: getResponsiveHeight(-8),
                    left: "50%",
                    transform: [{translateX: getResponsiveHeight(-8)}],
                    backgroundColor: "#3C3C3C",
                  }}
                />
              </View>
            )}
            <TouchableOpacity
              style={{
                height: getResponsiveHeight(24),
                width: getResponsiveHeight(24),
                borderRadius: 5,
                backgroundColor: drawColor,
                marginLeft: getResponsiveWidth(24),
                borderWidth: 2,
                borderColor: "#CCCCCC",
              }}
              onPress={() => setShowColorPicker(true)}
            />
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(28),
              }}
              onPress={() => {
                setShowWidthPicker(!showWidthPicker);
                setDrawState("draw");
              }}
            >
              <EcoPaintBrush
                width={getResponsiveHeight(23)}
                height={getResponsiveHeight(23)}
              />
            </TouchableOpacity>
            {drawElement.elementType === "drawing" &&
            <><TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(28),
              }}
              onPress={() => setShowShapePicker(true)}
            >
              <EcoTriangle
                width={getResponsiveHeight(22)}
                height={getResponsiveHeight(22)}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(28),
              }}
              onPress={() => setShowArtPicker(true)}
            >
              <EcoLargeArrow
                width={getResponsiveHeight(22)}
                height={getResponsiveHeight(22)}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(28),
              }}
              onPress={() => handleAddClipart("line")}
            >
              <EcoHorizontalLine
                width={getResponsiveHeight(22)}
                height={getResponsiveHeight(22)}
              />
            </TouchableOpacity>
            <TouchableOpacity
              
              style={{
                marginLeft: getResponsiveWidth(28),
              }}
              onPress={() => handleAddClipart("text")}
            >
              <EcoTextIcon
                width={getResponsiveHeight(19)}
                height={getResponsiveHeight(19)}
              />
            </TouchableOpacity></>}
          </View>
        }
      </GestureHandlerRootView>
      {showColorPicker && 
        <ColorPickerSlideup useDrawHelpers={helpers} />
      }
      {showArtPicker && 
        <ArtPicker useDrawHelpers={helpers} />
      }
      {showShapePicker && 
        <ShapePicker useDrawHelpers={helpers} />
      }
    </>
  )
}

export default DrawPage