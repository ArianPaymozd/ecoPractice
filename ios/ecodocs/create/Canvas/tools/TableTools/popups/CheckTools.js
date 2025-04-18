import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoTextOptions from "../../../../../assets/icons/EcoTextOptions.svg"
import EcoBold from "../../../../../assets/icons/EcoBold.svg"
import EcoItalics from "../../../../../assets/icons/EcoItalics.svg"
import EcoUnderline from "../../../../../assets/icons/EcoUnderline.svg"
import EcoAddOption from '../../../../../assets/icons/EcoAddOption.svg'
import EcoDeleteTick from "../../../../../assets/icons/EcoDeleteTick.svg"
import EcoBack from "../../../../../../assets/EcoBackArrow.svg"
import { useEffect, useState } from "react"
import { useUniversalState } from "../../../../../../Context"
import { useGlobalState } from "../../../../../Context"
import SlideUp from "../../../../../../universalComponents/SlideUp"



const CheckTools = ({useCanvasHelpers, useTableToolHelpers}) => {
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
    handleEditElementText,
    handleAddCheckboxOption,
    handleRemoveCheckboxOption,
    handleRemoveRadioOption,
    handleAddRadioOption,
    handleEditTable,
    handleMergeCells
  } = useCanvasHelpers 
  const {
    showCheckTools, setShowCheckTools,
    selectedElement, setSelectedElement,



    keyboardHeight,
  } = useTableToolHelpers
  const [focusedItem, setFocusedItem] = useState(null)
  

  return (
    <>
      <SlideUp 
        zIndex={35} 
        avoid={true}
        offset={-20}
        toggler={() => setShowCheckTools(false)}
      >
        <ScrollView 
          style={{
            paddingHorizontal: getResponsiveWidth(16),
            maxHeight: 4 * getResponsiveHeight(62) + getResponsiveHeight(156),
          }}>
          <Pressable>
            { Object.keys(selectedElement).filter(key => key.startsWith('check_') && key.endsWith('_label')).map((element, index) => {
              const count = element.split('_')[1]
              const label = selectedElement[`check_${count}_label`]
              const bold = selectedElement[`check_${count}_bold`]
              const italic = selectedElement[`check_${count}_italic`]
              const underline = selectedElement[`check_${count}_underline`]
              const font = selectedElement[`check_${count}_font`]
              const size = selectedElement[`check_${count}_size`]
              return (
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: getResponsiveHeight(20),
                  borderColor: '#5a5a5a',
                  borderBottomWidth: 1,
                  
                }}>
                  <TouchableOpacity
                    onPress={() => handleRemoveCheckboxOption(count, selectedElement.elementID)}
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
                      fontFamily: font,
                      fontSize: size,
                      fontWeight: bold ? "bold" : "normal",
                      fontStyle: italic ? "italic" : "normal",
                      textDecorationLine: underline ? "underline" : "none",
                    }}
                    placeholder={`Option ${parseInt(count) + 1}`}
                    placeholderTextColor='rgba(204,204,204,0.7)'
                    value={label}
                    onChangeText={(text) => handleEditElementText(`check_${count}_label`, text, selectedElement.elementID)}
                    numberOfLines={1}
                    onFocus={() => setFocusedItem(count)}
                    keyboardAppearance='dark'
                  />
                </View>
              )
                }
              )
            }
            <View
              style={{
                backgroundColor: '#171717',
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
					onPress={() => handleAddCheckboxOption(selectedElement.elementID)}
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

{focusedItem &&
          <>
            <TouchableOpacity
              onPress={() => {setShowTextOptions(true)}}
            >
              <EcoTextOptions height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleEditElement(`check_${focusedItem}_bold`, selectedElement[`check_${focusedItem}_bold`] ? false : true, selectedElement.elementID)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleEditElement(`check_${focusedItem}_italic`, selectedElement[`check_${focusedItem}_italic`] ? false : true, selectedElement.elementID)}
            >
              <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleEditElement(`check_${focusedItem}_underline`, selectedElement[`check_${focusedItem}_underline`] ? false : true, selectedElement.elementID)}
            >
              <EcoUnderline height={getResponsiveHeight(15)} width={getResponsiveWidth(12)} />
            </TouchableOpacity>
          
          </>
        }
        </Pressable>
      </ScrollView>
      {
        showTextOptions && 
        <View
          style={{
            position: "absolute",
            bottom: keyboardHeight,
            left: 0,
            width: getResponsiveWidth(390),
            height: getResponsiveHeight(224),
            backgroundColor: "#2A2A2A",
            zIndex: 20,
            paddingTop: getResponsiveHeight(28),
            paddingHorizontal: getResponsiveWidth(16),
          }}
					zIndex={40}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              borderBottomColor: "rgba(204, 204, 204, 0.55)",
              borderBottomWidth: 1,
              paddingBottom: getResponsiveHeight(25),
            }}
          >
            <TouchableOpacity
              onPress={() => setShowTextOptions(false)}
              style={{
                marginLeft: getResponsiveWidth(8),
              }}
            >
              <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(`check_${focusedItem}_bold`, selectedElement[`check_${focusedItem}_bold`] ? false : true, selectedElement.elementID)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(`check_${focusedItem}_italic`, selectedElement[`check_${focusedItem}_italic`] ? false : true, selectedElement.elementID)}
            >
              <EcoItalics height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(`check_${focusedItem}_underline`, selectedElement[`check_${focusedItem}_underline`] ? false : true, selectedElement.elementID)}
            >
              <EcoUnderline height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
          </View>
          <View
            style={{
              height: getResponsiveHeight(55),
              borderBottomColor: "rgba(204, 204, 204, 0.55)",
              borderBottomWidth: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontFamily: "Poppins-Regular",
                fontSize: getResponsiveHeight(15),
              }}
            >
              Font
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontFamily: "Poppins-Medium",
                  fontSize: getResponsiveHeight(15),
                }}
              >
                {selectedElement[`check_${focusedItem}_font`] || "Arial"}
              </Text>
              <View
                style={{
                  marginLeft: getResponsiveWidth(20),
                  transform: [{ rotate: "180deg" }]
                }}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </View>
            </View>
          </View>
          <View
            style={{
              height: getResponsiveHeight(55),
              borderBottomColor: "rgba(204, 204, 204, 0.55)",
              borderBottomWidth: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontFamily: "Poppins-Regular",
                fontSize: getResponsiveHeight(15),
              }}
            >
              Size
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                style={{
                  marginLeft: getResponsiveWidth(8),
                  transform: [{ rotate: "270deg" }]
                }}
                onPress={() => handleEditElement(`check_${focusedItem}_size`, selectedElement[`check_${focusedItem}_size`] - 1, selectedElement.elementID)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
              <Text
                style={{
                  color: "#FFFFFF",
                  fontFamily: "Poppins-Medium",
                  fontSize: getResponsiveHeight(15),
                  marginLeft: getResponsiveWidth(24),
                }}
              >
                {selectedElement[`check_${focusedItem}_size`]}
              </Text>
              <TouchableOpacity
                style={{
                  marginLeft: getResponsiveWidth(24),
                  transform: [{ rotate: "90deg" }]
                }}
                onPress={() => handleEditElement(`check_${focusedItem}_size`, selectedElement[`check_${focusedItem}_size`] + 1, selectedElement.elementID)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      }
      </>
    
  )
}

export default CheckTools