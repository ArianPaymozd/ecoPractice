import { Dimensions, Pressable, Text, TouchableOpacity, View } from "react-native"
import { Gesture, GestureDetector, TextInput } from "react-native-gesture-handler"
import Animated, { runOnJS } from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import EcoTrashCan from "../../../assets/icons/EcoTrashCan.svg"
import EcoLocked from "../../../../assets/EcoLocked.svg"
import { useGlobalState } from "../../../Context"

const AnimatedItem = ({element, index, useCanvasHelpers, children}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    shownPages
  } = useGlobalState()

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    showDeleteComponent, setShowDeleteComponent,
    setMoving,
    editingTable,
    selectedCell,




    dragStyles,


    handleEditElement,
    handleSelectElement,
    handleDeleteElement,
    handleLockElement,  
  } = useCanvasHelpers

  const tap = Gesture.Tap()
  .onBegin(() => {
    runOnJS(setMoving)(true)
  })


  return (
    <>
      {
        selected && selected.elementID === element.elementID && (!selected.cellID || selected.cellID === undefined) ?  
          <Animated.View
            key={index}
            style={[{
              height: element.height,
              width: element.width,
              position: "absolute",
              top: element.y,
              left: element.x,
            }, dragStyles]}
          >
            <DimentionAdjusters useCanvasHelpers={useCanvasHelpers} />
            <GestureDetector gesture={tap}>
              <View
                style={{
                  height: "100%",
                  width: "100%",
                }}
              >
                <TouchableOpacity
                  onPress={() => {shownPages['show_canvas_delete'] ? handleDeleteElement() : setShowDeleteComponent(true)}}
                  style={{
                    height: getResponsiveHeight(41),
                    width: getResponsiveHeight(41),
                    position: "absolute",
                    top: getResponsiveHeight(-49),
                    left: (element.width / 2) - getResponsiveHeight(49),
                    // left: (element.width / 2) - getResponsiveHeight(20.5),
                    backgroundColor: "#171717",
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <EcoTrashCan height={getResponsiveHeight(18)} width={getResponsiveWidth(16)} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleLockElement(element.elementID)}
                  style={{
                    height: getResponsiveHeight(41),
                    width: getResponsiveHeight(41),
                    position: "absolute",
                    top: getResponsiveHeight(-49),
                    left: (element.width / 2) + getResponsiveHeight(8),
                    backgroundColor: "#171717",
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <EcoLocked stroke={element.locked ? "red" : "white"} height={getResponsiveHeight(18)} width={getResponsiveWidth(16)} />
                </TouchableOpacity>
                {children}
              </View>
            </GestureDetector>
          </Animated.View>: 
          <TouchableOpacity
            onPress={() => {handleSelectElement(element)}}
            key={index}
            // disabled={editingTable && selectedCell && selectedCell.id !== element.cellID}
            style={{
              height: element.height,
              width: element.width,
              position: "absolute",
              top: element.y,
              left: element.x,
            }}
          >
            {children}
          </TouchableOpacity>
      }
    </>
  )
}

export default AnimatedItem