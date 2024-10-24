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
import { Path, Svg } from "react-native-svg"
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import React from "react"
import DimentionAdjusters from "./DimensionAdjusters"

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


    clipArtProps,
    clipArtStyle,


    draw,



    handleFinishDrawing,
    handleUndo,
    handleRedo,
    handleAddArrow,
    handleSelectClipart,
  } = helpers



  const AnimatedSvg = Animated.createAnimatedComponent(Svg)
  return (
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
              <>
                <AnimatedSvg
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    zIndex: selectedClipArt.index,
                  }, clipArtStyle]}
                  animatedProps={clipArtProps}
                >
                  <Path 
                    d="M22.7773 53V2" 
                    stroke="#1E1E1E" 
                    stroke-width={5}
                    stroke-linecap="round" 
                    stroke-linejoin="round"
                    fill={"none"}
                  />
                  <Path 
                    d="M1.9082 22.8636L22.7718 2L43.6355 22.8636" 
                    stroke={"#1E1E1E"}
                    stroke-width={5}
                    stroke-linecap={"round"} 
                    stroke-linejoin={"round"}
                    fill={"none"}
                  />
                </AnimatedSvg>
                <Animated.View
                  style={[{
                    position: "absolute",
                    top: selectedClipArt.top,
                    left: selectedClipArt.left,
                    zIndex: selectedClipArt.index,
                    borderWidth: 1,
                    borderColor: "blue"
                  }, clipArtStyle]}
                >
                  <DimentionAdjusters useDrawHelpers={helpers}/>
                </Animated.View>
              </>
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
                  }}
                >
                  
                  <Arrow
                    height={item.height}
                    width={item.width}
                    style={{
                      transform: [{rotate: `${item.rotation}deg`}],
                    }}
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
        <TouchableOpacity
          style={{
            height: getResponsiveHeight(24),
            width: getResponsiveHeight(24),
            borderRadius: 2,
            backgroundColor: "#CCCCCC",
            marginLeft: getResponsiveWidth(24),
          }}
        />
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(28),
          }}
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
  )
}

export default DrawPage