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
    handleSave
  } = useConsumeHelpers

  const helpers = useDrawHelpers(useConsumeHelpers)

  const {
    paths, setPaths,
    curPath, setCurPath,
    actionState,
    drawState,
    selectedClipArt,
    drawColor, setDrawColor,
    showColorPicker, setShowColorPicker,
    showWidthPicker, setShowWidthPicker,
    drawWidth, setDrawWidth,


    moving,


    clipArtProps,
    clipArtStyle,


    draw,



    handleFinishDrawing,
    handleUndo,
    handleRedo,
    handleAddArrow,
    handleSelectClipart,
  } = helpers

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
        <Text
          style={{
            fontFamily: "Poppins-Medium",
            color: "#CCCCCC",
            fontSize: getResponsiveHeight(12),
            marginLeft: getResponsiveWidth(16),
            marginTop: getResponsiveHeight(53),
          }}
        >
          Draw a picture of the trees you see:
        </Text>

          <GestureDetector 
            gesture={draw}
          >
            <View
              style={{
                width: getResponsiveWidth(358),
                height: getResponsiveHeight(463),
                backgroundColor: "#F1F1F1",
                marginTop: getResponsiveHeight(16),
                marginLeft: getResponsiveWidth(16),
              }}
            >
              <Svg height={getResponsiveHeight(463)} width={getResponsiveWidth(358)}>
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
                  <Arrow height={"100%"} width={"100%"} />
                </AnimatedTouchableOpacity>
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
                    />
                  </TouchableOpacity>
                )})
              }
            </View>
          </GestureDetector>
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
                      setDrawWidth(item)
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
            onPress={() => setShowWidthPicker(!showWidthPicker)}
          >
            <EcoPaintBrush
              width={getResponsiveHeight(23)}
              height={getResponsiveHeight(23)}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginLeft: getResponsiveWidth(28),
            }}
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
            onPress={() => handleAddArrow()}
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
          >
            <EcoTextIcon
              width={getResponsiveHeight(19)}
              height={getResponsiveHeight(19)}
            />
          </TouchableOpacity>
        </View>
      </GestureHandlerRootView>
      {showColorPicker && <SlideUp toggler={() => setShowColorPicker(false)}>
        <TouchableOpacity
          style={{
            position: "absolute",
            height: getResponsiveHeight(15),
            width: getResponsiveWidth(20),
            top: getResponsiveHeight(36),
            right: getResponsiveWidth(24),
            zIndex: 10000,
          }}
          onPress={() => setShowColorPicker(false)}
        >
          <EcoCheck 
            stroke={"#93DDFF"}
            height={"100%"}
            width={"100%"}
          />
        </TouchableOpacity>
        <ColorPicker
          value={drawColor}
          onComplete={({ hex }) => {
            setDrawColor(hex)
          }}
          style={{
            width: deviceWidth,
            height: getResponsiveHeight(376),
            backgroundColor: "#2A2A2A",
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
          }}
        >
        <Preview
          hideInitialColor={true}
          hideText={true}
          style={{
            height: getResponsiveHeight(27),
            width: getResponsiveHeight(27),
            backgroundColor: "#2A2A2A",
            marginLeft: getResponsiveWidth(300),
            position: "absolute",
            top: getResponsiveHeight(30),
            left: getResponsiveWidth(-280),
            borderRadius: 5,
          }}
        />
        <PreviewText 
          style={{
            position: "absolute",
            height: getResponsiveHeight(35),
            width: getResponsiveWidth(251),
            top: getResponsiveHeight(26),
            left: getResponsiveWidth(67),
            backgroundColor: "#0D0D0D",
            borderRadius: 3,
            color: "#F1F1F1",
            fontSize: getResponsiveHeight(12),
            fontFamily: "Poppins-Medium",
            fontSize: getResponsiveHeight(14),
          }}
        />
        <Panel1
          thumbShape="hollow"
          thumbColor="none"
          thumbSize={getResponsiveHeight(20)}
          thumbStyle={{
            borderWidth: 0,
            backgroundColor: "rgba(0,0,0,0)",
          }}
          thumbInnerStyle={{
            borderRadius: 50,
            borderColor: "#F1F1F1",
            borderWidth: 4,
            width: getResponsiveHeight(20),
            height: getResponsiveHeight(20),
            backgroundColor: "transparent",
          }}
          style={{
            height: getResponsiveHeight(235),
            width: getResponsiveWidth(236),
            backgroundColor: "#2A2A2A",
            position: "absolute",
            top: getResponsiveHeight(97),
            left: getResponsiveWidth(40),
          }}
        />
        <HueSlider 
          vertical={true}
          thumbShape="hollow"
          thumbColor="none"
          thumbSize={getResponsiveHeight(31)}
          thumbStyle={{
            borderWidth: 0,
            backgroundColor: "rgba(0,0,0,0)",
          }}
          thumbInnerStyle={{
            borderRadius: 50,
            borderColor: "#F1F1F1",
            borderWidth: 5,
            width: getResponsiveHeight(31),
            height: getResponsiveHeight(31),
            backgroundColor: "transparent",
          }}
          style={{
            height: getResponsiveHeight(230),
            width: getResponsiveWidth(44),
            backgroundColor: "#2A2A2A",
            position: "absolute",
            top: getResponsiveHeight(-135),
            left: getResponsiveWidth(316),
            borderRadius: 50,
          }}
        />
        </ColorPicker>
      </SlideUp>}
    </>
  )
}

export default DrawPage