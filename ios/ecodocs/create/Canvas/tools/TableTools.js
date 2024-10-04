import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import SlideUp from "../../../../universalComponents/SlideUp"
import { useUniversalState } from "../../../../Context"
import EcoTextOptions from "../../../assets/icons/EcoTextOptions.svg"
import EcoBold from "../../../assets/icons/EcoBold.svg"
import EcoItalics from "../../../assets/icons/EcoItalics.svg"
import EcoUnderline from "../../../assets/icons/EcoUnderline.svg"
import EcoAnnotate from "../../../assets/icons/EcoAnnotate.svg"
import EcoHighlight from "../../../assets/icons/EcoHighlight.svg"
import EcoLeftAlign from "../../../assets/icons/EcoLeftAlign.svg"
import EcoCenterAlign from "../../../assets/icons/EcoCenterAlign.svg"
import EcoRightAlign from "../../../assets/icons/EcoRightAlign.svg"
import EcoBlockAlign from "../../../assets/icons/EcoBlockAlign.svg"
import EcoBack from "../../../../assets/EcoBackArrow.svg"



const TableTools = ({useCanvasHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    useKeyboard
  } = useUniversalState()

  const {
    selected, setSelected,
    showTextOptions, setShowTextOptions,
    selectedText, setSelectedText,
    editingTable, setEditingTable,




    handleEditElement,
    handleMergeCells, 
  } = useCanvasHelpers 
  const keyboardHeight = useKeyboard()

  return (
    <>
      <ScrollView
        style={{
          position: "absolute",
          bottom: keyboardHeight,
          left: 0,
          width: getResponsiveWidth(390),
          backgroundColor: "#2A2A2A",
          zIndex: 20,
          paddingTop: getResponsiveHeight(20),
        }}
        keyboardShouldPersistTaps={'always'}
        horizontal={true}
      >
        <Pressable
          style={{
            flexDirection: "row",
            paddingHorizontal: getResponsiveWidth(24),
          }}
        >
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(80),
            }}
            onPress={() => {
              setEditingTable(true)
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(80),
              marginLeft: getResponsiveWidth(24),
            }}
            onPress={() => {
              handleMergeCells()
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >Merge</Text>
          </TouchableOpacity>
        </Pressable>
      </ScrollView>
    </>
  )
}

export default TableTools