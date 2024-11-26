import { Dimensions, Pressable, Text, TouchableOpacity, View } from "react-native"
import { Gesture, GestureDetector, TextInput } from "react-native-gesture-handler"
import Animated, { runOnJS } from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"
import DimentionAdjusters from "./DimensionAdjusters"

const AnimatedItem = ({item, key, useDrawHelpers, aspectRatio, children}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    shownPages
  } = useGlobalState()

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
    focused, setFocused,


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
  } = useDrawHelpers

  const tap = Gesture.Tap()
  .onBegin(() => {
    moving.value = true
  })


  return (
    <>
      {
        selectedClipArt && selectedClipArt.id === item.id ?  
          <Animated.View
            key={key}
            style={[{
              position: "absolute",
              top: selectedClipArt.top,
              left: selectedClipArt.left,
              aspectRatio: aspectRatio,
              zIndex: 100,
            }, clipArtStyle]}
          >
            <DimentionAdjusters useDrawHelpers={useDrawHelpers} />
            <GestureDetector gesture={tap}>
              <View
                style={{
                  height: "100%",
                  width: "100%",
                }}
              >
                {children}
              </View>
            </GestureDetector>
          </Animated.View>: 
          <TouchableOpacity
            onPress={() => {handleSelectClipart(item)}}
            key={key}
            style={{
              position: "absolute",
              top: item.top,
              left: item.left,
              zIndex: item.index,
              aspectRatio: aspectRatio,
              width: item.width,
              transform: [{rotate: `${item.rotation}deg`}],
            }}
          >
            {children}
          </TouchableOpacity>
      }
    </>
  )
}

export default AnimatedItem