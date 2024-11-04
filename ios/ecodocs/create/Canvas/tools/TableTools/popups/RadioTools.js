import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoTextOptions from "../../../../../assets/icons/EcoTextOptions.svg"
import EcoBold from "../../../../../assets/icons/EcoBold.svg"
import EcoItalics from "../../../../../assets/icons/EcoItalics.svg"
import EcoUnderline from "../../../../../assets/icons/EcoUnderline.svg"
import EcoAddOption from '../../../../../assets/icons/EcoAddOption.svg'
import EcoDeleteTick from "../../../../../assets/icons/EcoDeleteTick.svg"
import { useUniversalState } from "../../../../../../Context"
import { useGlobalState } from "../../../../../Context"
import SlideUp from "../../../../../../universalComponents/SlideUp"



const RadioTools = ({useCanvasHelpers, useTableToolHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    useKeyboard
  } = useUniversalState()

  const {
    elements
  } = useGlobalState()

  const {
    selected, setSelected,
    showTextOptions, setShowTextOptions,
    selectedText, setSelectedText,
    editingTable, setEditingTable,
    showEditTable, setShowEditTable,
    selectedCell, setSelectedCell,
    showComponentsSlideup, setShowComponentsSlideup,



    curCell,
    cellSelect,





    handleEditElement,
    handleAddCheckboxOption,
    handleRemoveCheckboxOption,
    handleRemoveRadioOption,
    handleAddRadioOption,
    handleEditTable,
    handleMergeCells
  } = useCanvasHelpers 
  const {
    showRadioTools, setShowRadioTools,
    selectedElement, setSelectedElement,



    keyboardHeight,
  } = useTableToolHelpers
  

  return (
    <>
      <SlideUp 
        zIndex={35} 
        avoid={true}
        offset={-20}
        toggler={() => setShowRadioTools(false)}
      >
        <ScrollView 
          style={{
            paddingHorizontal: getResponsiveWidth(16),
            maxHeight: 4 * getResponsiveHeight(62) + getResponsiveHeight(156),
          }}>
          <Pressable>
            {Object.keys(selectedElement).filter(key => key.startsWith('radio_') && key.endsWith('_label')).map((element, index) => {
              const count = element.split('_')[1]
              return (
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: getResponsiveHeight(20),
                  borderColor: '#5a5a5a',
                  borderBottomWidth: 1,
                  
                }}>
                  <TouchableOpacity
                    onPress={() => handleRemoveRadioOption(count, selectedElement.elementID)}
                    style={{
                      marginRight: getResponsiveWidth(16),
                    }}
                  >
                    <EcoDeleteTick 
                      height={getResponsiveHeight(23)}
                      width={getResponsiveWidth(23)}	
                    />
                  </TouchableOpacity>

                  <TextInput
                    style={{
                      color: '#f1f1f1',
                      fontSize: getResponsiveHeight(16),
                    }}
                    placeholder={`Option ${parseInt(count) + 1}`}
                    placeholderTextColor='rgba(204,204,204,0.7)'
                    value={selectedElement[`radio_${count}_label`]}
                    onChangeText={(text) => handleEditElement(`radio_${count}_label`, text, selectedElement.elementID)}
                    numberOfLines={1}
                  />
                </View>
              )
                }
              )
            }
            <View
              style={{
                backgroundColor: '#1e1e1e',
                marginBottom: getResponsiveHeight(110),
              }}
            />
          </Pressable>
        </ScrollView>
      </SlideUp>
      <ScrollView
        style={{
          position: "absolute",
          bottom: keyboardHeight,
          left: 0,
          width: getResponsiveWidth(390),
          height: getResponsiveHeight(75),
          backgroundColor: "#2A2A2A",
          zIndex: 20,
          paddingTop: getResponsiveHeight(20),
        }}
        keyboardShouldPersistTaps={'always'}
        horizontal={true}
        zIndex={40}
      >
        <Pressable
          style={{
            flexDirection: "row",
            paddingHorizontal: getResponsiveWidth(24),
            alignItems: "center",
            marginBottom: getResponsiveHeight(40),
          }}
        >
        <TouchableOpacity
          onPress={() => handleAddRadioOption(selectedElement.elementID)}
        >
          <EcoAddOption 
            height={getResponsiveHeight(21)} 
            width={getResponsiveWidth(21)} 
          />
        </TouchableOpacity>

        <View 
          style={{
            height: getResponsiveHeight(25),
            width: 1,
            backgroundColor: "#818181",
            marginLeft: getResponsiveWidth(16),
            marginRight: getResponsiveWidth(16),
          }}
        />

        <TouchableOpacity
          onPress={() => {setShowTextOptions(true)}}
        >
          <EcoTextOptions height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selectedElement.elementID, "bold", selected.bold ? false : true)}
        >
          <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selectedElement.elementID, "italic", selected.italic ? false : true)}
        >
          <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selectedElement.elementID, "underline", selected.underline ? false : true)}
        >
          <EcoUnderline height={getResponsiveHeight(15)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        </Pressable>
      </ScrollView>
    </>
  )
}

export default RadioTools