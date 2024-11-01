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
import EcoEdit from "../../../assets/icons/EcoEdit.svg"
import EcoEditTable from "../../../assets/icons/EcoEditTable.svg"
import EcoBack from "../../../../assets/EcoBackArrow.svg"
import EcoMinus from "../../../assets/icons/EcoMinus.svg"
import EcoPlus from "../../../assets/icons/EcoPlus.svg"
import EcoCheck from "../../../assets/icons/EcoCheck.svg"
import EcoAddOption from '../../../assets/icons/EcoAddOption.svg'
import EcoDeleteTick from "../../../assets/icons/EcoDeleteTick.svg"
import EcoMerge from "../../../assets/icons/EcoMerge.svg"
import { useEffect, useState } from "react"
import { useGlobalState } from "../../../Context"



const TableTools = ({useCanvasHelpers}) => {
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
    handleCheckBox,
    handleAddCheckboxOption,
    handleRemoveCheckboxOption,
    handleRemoveRadioOption,
    handleAddRadioOption,
    handleEditTable,
    handleMergeCells
  } = useCanvasHelpers 
  const keyboardHeight = useKeyboard()
  const [columnCount, setColumnCount] = useState(Object.keys(selected).filter((key => key.startsWith("column_"))).length)
  const [rowCount, setRowCount] = useState(Object.keys(selected).filter((key => key.startsWith("row_"))).length)
  const [showCheckTools, setShowCheckTools] = useState(false)
  const [showRadioTools, setShowRadioTools] = useState(false)
  const [selectedElement, setSelectedElement] = useState(null)

  useEffect(() => {
    if (!selectedCell) return
    const foundElement = elements.find(element => element.cellID === selectedCell.id)
    console.log("foundElement", foundElement)
    if (foundElement) {
      setSelectedElement(foundElement)
    } else {
      setSelectedElement(null)
    }
  }, [JSON.stringify(selectedCell), JSON.stringify(elements)])
  

  return (
    <>
      {
        !editingTable && (
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: deviceHeight,
              height: getResponsiveHeight(146),
              backgroundColor: "#1E1E1E",
              borderTopWidth: 1,
              borderColor: 'rgba(204, 204, 204, 0.55)',
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: 'rgba(204, 204, 204, 0.31)',
                height: getResponsiveHeight(62),
                width: getResponsiveHeight(62),
                justifyContent: "center",
                alignItems: 'center',
                borderRadius: 50,
                marginLeft: getResponsiveWidth(164),
                marginTop: getResponsiveHeight(21),
              }}
              onPress={() => setEditingTable(true)}
            >
              <EcoEdit 
                height={getResponsiveHeight(24)}
                width={getResponsiveHeight(24)}
              />
            </TouchableOpacity>
          </View>
        )
      }
      {editingTable &&
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: deviceHeight,
            height: getResponsiveHeight(146),
            backgroundColor: "#1E1E1E",
            borderTopWidth: 1,
            borderColor: 'rgba(204, 204, 204, 0.55)',
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: getResponsiveHeight(76),
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setEditingTable(false)
                setSelectedCell(null)
                curCell.value = null
              }}
            >
              <EcoCheck 
                stroke={"#93DDFF"}
                height={getResponsiveHeight(19)}
                width={getResponsiveWidth(25)}
              />
            </TouchableOpacity>
          </View>
        </View>
      }
      {editingTable && <ScrollView
        style={{
          position: "absolute",
          bottom: keyboardHeight,
          left: 0,
          width: getResponsiveWidth(390),
          height: getResponsiveHeight(81),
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
        {!selectedCell && <TouchableOpacity
          onPress={() => setShowEditTable(true)}
        >
          <EcoEditTable height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>}
        {selectedCell && <TouchableOpacity
          onPress={() => setShowComponentsSlideup(true)}
        >
          <EcoAddOption height={getResponsiveHeight(18)} width={getResponsiveHeight(18)} />
        </TouchableOpacity>}
        {selectedCell && 
        selectedCell.rowStart !== cellSelect.value.topRow && <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleMergeCells()}
        >
          <EcoMerge height={getResponsiveHeight(18)} width={getResponsiveHeight(18)} />
        </TouchableOpacity>}
        <View 
          style={{
            height: getResponsiveHeight(25),
            width: 1,
            backgroundColor: "#818181",
            marginLeft: getResponsiveWidth(16),
            marginRight: getResponsiveWidth(16),
          }}
        />
        {selectedElement && selectedElement.elementType === "text" && <><TouchableOpacity
          onPress={() => setShowTextOptions(true)}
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
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
        >
          <EcoAnnotate height={getResponsiveHeight(17)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selectedElement.elementID, "highlighted", selected.highlighted ? [...selected.highlighted, selectedText] : [selectedText])}
        >
          <EcoHighlight height={getResponsiveHeight(14)} width={getResponsiveWidth(14)} />
        </TouchableOpacity></>
        }
        {selectedElement && selectedElement.elementType === "checkBox" && 
          <TouchableOpacity
            onPress={() => setShowCheckTools(true)}
          >
            <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
          </TouchableOpacity>
        }
        {selectedElement && selectedElement.elementType === "radio" && 
          <TouchableOpacity
            onPress={() => setShowRadioTools(true)}
          >
            <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
          </TouchableOpacity>
        }
        <View 
          style={{
            height: getResponsiveHeight(25),
            width: 1,
            backgroundColor: "#818181",
            marginLeft: getResponsiveWidth(16),
          }}
        />
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selectedElement.elementID, "textAlignment", "left")}
        >
          <EcoLeftAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        </Pressable>
      </ScrollView>}
      {showEditTable && <SlideUp
        toggler={() => setShowEditTable(false)}
        padding={true}
      >
        <View
          style={{
            width: deviceWidth,
            height: getResponsiveHeight(343),
            backgroundColor: "#1E1E1E",
            borderTopRightRadius: getResponsiveHeight(14),
            borderTopLeftRadius: getResponsiveHeight(14),
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: getResponsiveHeight(28),
            }}
          >
            <TouchableOpacity
              onPress={() => setShowEditTable(false)}
            >
              <EcoBack />
            </TouchableOpacity>
            <Text
              style={{
                fontFamily: "Poppins-SemiBold",
                color: "#f1f1f1",
                fontSize: getResponsiveHeight(18),
                marginLeft: getResponsiveWidth(20),
              }}
            >
              Edit Table
            </Text>
          </View>
          <View 
            style={{
              backgroundColor: "#5A5A5A",
              height: getResponsiveHeight(1),
              width: "100%",
              marginTop: getResponsiveHeight(20),
            }}
          />
          <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: getResponsiveHeight(24),
          }}>
            <Text
              style={{
                fontFamily: "Poppins-Medium",
                color: "#F1F1F1",
                fontSize: getResponsiveHeight(15),
              }}
            >
              Columns
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginLeft: getResponsiveWidth(200),
              }}
            >
              <TouchableOpacity
                onPress={() => setColumnCount(columnCount - 1)}
              >
                <EcoMinus 
                  height={getResponsiveHeight(15)}
                  width={getResponsiveWidth(15)}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontFamily: "Poppins-Medium",
                  color: "#F1F1F1",
                  fontSize: getResponsiveHeight(16),
                  marginLeft: getResponsiveWidth(24),
                  marginRight: getResponsiveWidth(24),
                }}
              >
                {columnCount}
              </Text>
              <TouchableOpacity
                onPress={() => setColumnCount(columnCount + 1)}
              >
                <EcoPlus 
                  height={getResponsiveHeight(15)}
                  width={getResponsiveWidth(15)}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: getResponsiveHeight(29),
          }}>
            <Text
              style={{
                fontFamily: "Poppins-Medium",
                color: "#F1F1F1",
                fontSize: getResponsiveHeight(15),
              }}
            >
              Rows
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginLeft: getResponsiveWidth(229),
              }}
            >
              <TouchableOpacity
                onPress={() => setRowCount(rowCount - 1)}
              >
                <EcoMinus 
                  height={getResponsiveHeight(15)}
                  width={getResponsiveWidth(15)}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontFamily: "Poppins-Medium",
                  color: "#F1F1F1",
                  fontSize: getResponsiveHeight(16),
                  marginLeft: getResponsiveWidth(24),
                  marginRight: getResponsiveWidth(24),
                }}
              >
                {rowCount}
              </Text>
              <TouchableOpacity
                onPress={() => setRowCount(rowCount + 1)}
              >
                <EcoPlus 
                  height={getResponsiveHeight(15)}
                  width={getResponsiveWidth(15)}
                />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity
            style={{
              height: getResponsiveHeight(48),
              width: getResponsiveWidth(358),
              borderRadius: 29,
              backgroundColor: "#76B1CC",
              justifyContent: "center",
              alignItems: "center",
              marginTop: getResponsiveHeight(61),
            }}
            onPress={() => handleEditTable(rowCount, columnCount)}
          >
            <Text
              style={{
                fontFamily: "Poppins-SemiBold",
                color: "#F1F1F1",
                fontSize: getResponsiveHeight(14),
              }}
            >
              Save Changes
            </Text>
          </TouchableOpacity>
        </View>
      </SlideUp>}
      {showCheckTools && 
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
                    }}
                    placeholder={`Option ${parseInt(count) + 1}`}
                    placeholderTextColor='rgba(204,204,204,0.7)'
                    value={selectedElement[`check_${count}_label`]}
                    onChangeText={(text) => handleCheckBox(`check_${count}_label`, text, selectedElement.elementID)}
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
      }
      {showRadioTools && 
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
                      onChangeText={(text) => handleCheckBox(`radio_${count}_label`, text, selectedElement.elementID)}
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
      }
    </>
  )
}

export default TableTools