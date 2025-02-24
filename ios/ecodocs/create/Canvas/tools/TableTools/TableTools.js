import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoTextOptions from "../../../../assets/icons/EcoTextOptions.svg"
import EcoBold from "../../../../assets/icons/EcoBold.svg"
import EcoItalics from "../../../../assets/icons/EcoItalics.svg"
import EcoArchive from "../../../../assets/icons/EcoArchive.svg"
import EcoUnderline from "../../../../assets/icons/EcoUnderline.svg"
import EcoAnnotate from "../../../../assets/icons/EcoAnnotate.svg"
import EcoHighlight from "../../../../assets/icons/EcoHighlight.svg"
import EcoLeftAlign from "../../../../assets/icons/EcoLeftAlign.svg"
import EcoCenterAlign from "../../../../assets/icons/EcoCenterAlign.svg"
import EcoRightAlign from "../../../../assets/icons/EcoRightAlign.svg"
import EcoNoBorders from "../../../../assets/icons/EcoNoBorders.svg"
import EcoAllBorders from "../../../../assets/icons/EcoAllBorders.svg"
import EcoInsideBorders from "../../../../assets/icons/EcoInsideBorders.svg"
import EcoOutsideBorders from "../../../../assets/icons/EcoOutsideBorders.svg"
import EcoTopBorder from "../../../../assets/icons/EcoTopBorder.svg"
import EcoBottomBorder from "../../../../assets/icons/EcoBottomBorder.svg"
import EcoLeftBorder from "../../../../assets/icons/EcoLeftBorder.svg"
import EcoRightBorder from "../../../../assets/icons/EcoRightBorder.svg"
import EcoEdit from "../../../../assets/icons/EcoEdit.svg"
import EcoEditTable from "../../../../assets/icons/EcoEditTable.svg"
import EcoBack from "../../../../../assets/EcoBackArrow.svg"
import EcoMinus from "../../../../assets/icons/EcoMinus.svg"
import EcoPlus from "../../../../assets/icons/EcoPlus.svg"
import EcoCheck from "../../../../assets/icons/EcoCheck.svg"
import EcoAddOption from '../../../../assets/icons/EcoAddOption.svg'
import EcoDeleteTick from "../../../../assets/icons/EcoDeleteTick.svg"
import EcoMerge from "../../../../assets/icons/EcoMerge.svg"
import EcoAddRowTop from "../../../../assets/icons/EcoAddRowTop.svg"
import EcoAddRowBottom from "../../../../assets/icons/EcoAddRowBottom.svg"
import EcoAddRowLeft from "../../../../assets/icons/EcoAddRowLeft.svg"
import EcoAddRowRight from "../../../../assets/icons/EcoAddRowRight.svg"
import { useEffect, useState } from "react"
import { useUniversalState } from "../../../../../Context"
import { useGlobalState } from "../../../../Context"
import SlideUp from "../../../../../universalComponents/SlideUp"
import EditTable from "./popups/EditTable"
import CheckTools from "./popups/CheckTools"
import RadioTools from "./popups/RadioTools"
import useTableToolHelpers from "./useTableToolHelpers"
import Animated from "react-native-reanimated"
import SvgButton from "../../../../../ecoUI/SvgButton"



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
    multipleCellsSelected,
    setFocused,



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
  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)


  const helpers = useTableToolHelpers(useCanvasHelpers)

  const {
    columnCount, setColumnCount,
    rowCount, setRowCount,
    showCheckTools, setShowCheckTools,
    showRadioTools, setShowRadioTools,
    selectedElement, setSelectedElement,
    showAlignmentTools, setShowAlignmentTools,



    keyboardHeight,
    heightStyle,



    handleAlignment,
    handleAddSingle,
    handleRemoveBorder,
    handleRemoveInnerBorders,
    handleRemoveAllBorders,
    handleRemoveOutsideBorders,
    handleRemoveTopBorder,
    handleRemoveBottomBorder,
    handleRemoveLeftBorder,
    handleRemoveRightBorder,
    handleAddAllBorders,
    handleDeleteTableElement,
  } = helpers

  const mergeButtonStyle = {
    
  }
  

  return (
    <>
      {
        !editingTable && 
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
      }
      {editingTable &&
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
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
      {editingTable && 
        <>
          <Animated.View
            style={[{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: getResponsiveHeight(81),
              width: getResponsiveWidth(390),
              backgroundColor: "#2A2A2A",
            }, heightStyle]}
          />
          <Animated.ScrollView
            style={[{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: getResponsiveWidth(390),
              height: getResponsiveHeight(132),
              zIndex: 20,
              overflow: "visible",
            }, heightStyle]}
            keyboardShouldPersistTaps={'always'}
            horizontal={true}
          >
            <Pressable
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: getResponsiveHeight(81),
                paddingTop: getResponsiveHeight(20),
                paddingHorizontal: getResponsiveHeight(20),
                width: getResponsiveWidth(8000),
                zIndex: 20,
                overflow: "visible",
                flexDirection: "row",
              }}
            >
              {!selectedCell && 
                <TouchableOpacity
                  onPress={() => setShowEditTable(true)}
                >
                  <EcoEditTable height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
                </TouchableOpacity>
              }
              {selectedCell && 
                <TouchableOpacity
                  onPress={() => setShowComponentsSlideup(true)}
                >
                  <EcoAddOption height={getResponsiveHeight(18)} width={getResponsiveHeight(18)} />
                </TouchableOpacity>
              }
              {multipleCellsSelected && 
                <TouchableOpacity
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleMergeCells()}
                >
                  <EcoMerge height={getResponsiveHeight(18)} width={getResponsiveHeight(18)} />
                </TouchableOpacity>
              }
              {selectedCell && 
                <TouchableOpacity
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleDeleteTableElement()}
                >
                  <EcoArchive stroke="" height={getResponsiveHeight(18)} width={getResponsiveHeight(18)} />
                </TouchableOpacity>
              }
              {selectedElement && 
              selectedElement.elementType === "text" && 
                <>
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
                    onPress={() => setFocused(prev => !prev)}
                  >
                    <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      marginLeft: getResponsiveWidth(24),
                    }}
                    onPress={() => setShowTextOptions(true)}
                  >
                    <EcoTextOptions height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      marginLeft: getResponsiveWidth(24),
                    }}
                    onPress={() => handleEditElement("bold", selectedElement.bold ? false : true, selectedElement.elementID, )}
                  >
                    <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      marginLeft: getResponsiveWidth(24),
                    }}
                    onPress={() => handleEditElement("italic", selectedElement.italic ? false : true, selectedElement.elementID, )}
                  >
                    <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      marginLeft: getResponsiveWidth(24),
                    }}
                    onPress={() => handleEditElement("underline", selectedElement.underline ? false : true, selectedElement.elementID, )}
                  >
                    <EcoUnderline height={getResponsiveHeight(15)} width={getResponsiveWidth(12)} />
                  </TouchableOpacity>
                  {/* <TouchableOpacity
                    style={{
                      marginLeft: getResponsiveWidth(24),
                    }}
                  >
                    <EcoAnnotate height={getResponsiveHeight(17)} width={getResponsiveWidth(17)} />
                  </TouchableOpacity> */}
                  <TouchableOpacity
                    style={{
                      marginLeft: getResponsiveWidth(24),
                    }}
                    onPress={() => handleEditElement("highlighted", selectedElement.highlighted ? [...selectedElement.highlighted, selectedText] : [selectedText], selectedElement.elementID, )}
                  >
                    <EcoHighlight height={getResponsiveHeight(14)} width={getResponsiveWidth(14)} />
                  </TouchableOpacity>
                </>
              }
              {selectedElement && 
              (
                selectedElement.elementType === "checkBox" || 
                selectedElement.elementType === "radio"
              ) &&
                <View 
                  style={{
                    height: getResponsiveHeight(25),
                    width: 1,
                    backgroundColor: "#818181",
                    marginLeft: getResponsiveWidth(16),
                    marginRight: getResponsiveWidth(16),
                  }}
                />
              }
              {selectedElement && 
              selectedElement.elementType === "checkBox" && 
                <TouchableOpacity
                  onPress={() => setShowCheckTools(true)}
                >
                  <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
                </TouchableOpacity>
              }
              {selectedElement && 
              selectedElement.elementType === "radio" && 
                <TouchableOpacity
                  onPress={() => setShowRadioTools(true)}
                >
                  <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
                </TouchableOpacity>
              }
              {selectedCell && !multipleCellsSelected && <><View 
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
                onPress={() => setShowAlignmentTools(prev => !prev)}
              >
                <EcoAddRowTop height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
                {showAlignmentTools && 
                  <View
                    style={{
                      position: "absolute",
                      top: getResponsiveHeight(-64),
                      left: getResponsiveWidth(-109),
                      width: getResponsiveWidth(130),
                      height: getResponsiveHeight(35),
                      backgroundColor: "#3C3C3C",
                      borderRadius: 5,
                      flexDirection: "row",
                      justifyContent: "space-evenly",
                      alignItems: "center",
                      zIndex: 10,
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => handleAddSingle("top")}
                    >
                      <EcoAddRowTop 
                        height={getResponsiveHeight(15)} 
                        width={getResponsiveWidth(17)} 
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleAddSingle("bottom")}
                    >
                      <EcoAddRowBottom 
                        height={getResponsiveHeight(15)} 
                        width={getResponsiveWidth(17)} 
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleAddSingle("left")}
                    >
                      <EcoAddRowLeft 
                        height={getResponsiveHeight(15)} 
                        width={getResponsiveWidth(17)} 
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleAddSingle("right")}
                    >
                      <EcoAddRowRight 
                        height={getResponsiveHeight(15)} 
                        width={getResponsiveWidth(17)} 
                      />
                    </TouchableOpacity>

                    <View 
                      style={{
                        position: "absolute",
                        bottom: getResponsiveHeight(-8),
                        left: getResponsiveWidth(109),
                        height: getResponsiveHeight(16),
                        width: getResponsiveHeight(16),
                        backgroundColor: "#3C3C3C",
                        borderRadius: 50
                      }}
                    />
                  </View>
                }
              </TouchableOpacity>
              </>}
              {selectedCell && <><View 
                style={{
                  height: getResponsiveHeight(25),
                  width: 1,
                  backgroundColor: "#818181",
                  marginLeft: getResponsiveWidth(16),
                }}
              />
              {!multipleCellsSelected && <>
              <SvgButton
                hitSlop={getResponsiveHeight(5)}
                style={{
                  marginLeft: getResponsiveWidth(24),
                }}
                onPress={() => handleRemoveBorder('top')}
              >
                <EcoTopBorder
                  height={getResponsiveHeight(18)}
                  width={getResponsiveHeight(18)}
                />
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(5)}
                style={{
                  marginLeft: getResponsiveWidth(24),
                }}
                onPress={() => handleRemoveBorder('bottom')}
              >
                <EcoBottomBorder
                  height={getResponsiveHeight(18)}
                  width={getResponsiveHeight(18)}
                />
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(5)}
                style={{
                  marginLeft: getResponsiveWidth(24),
                }}
                onPress={() => handleRemoveBorder('left')}
              >
                <EcoLeftBorder
                  height={getResponsiveHeight(18)}
                  width={getResponsiveHeight(18)}
                />
              </SvgButton>
              <SvgButton
                hitSlop={getResponsiveHeight(5)}
                style={{
                  marginLeft: getResponsiveWidth(24),
                }}
                onPress={() => handleRemoveBorder('right')}
              >
                <EcoRightBorder
                  height={getResponsiveHeight(18)}
                  width={getResponsiveHeight(18)}
                />
              </SvgButton>
              </>}
              {multipleCellsSelected && 
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveInnerBorders()}
                >
                  <EcoInsideBorders
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleAddAllBorders()}
                >
                  <EcoAllBorders 
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveAllBorders(cellSelect)}
                >
                  <EcoNoBorders 
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveOutsideBorders()}
                >
                  <EcoOutsideBorders 
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveTopBorder()}
                >
                  <EcoTopBorder
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveBottomBorder()}
                >
                  <EcoBottomBorder
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveLeftBorder()}
                >
                  <EcoLeftBorder
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
                <SvgButton
                  hitSlop={getResponsiveHeight(5)}
                  style={{
                    marginLeft: getResponsiveWidth(24),
                  }}
                  onPress={() => handleRemoveRightBorder()}
                >
                  <EcoRightBorder
                    height={getResponsiveHeight(18)}
                    width={getResponsiveHeight(18)}
                  />
                </SvgButton>
              </View>
              }</>}
            </Pressable>
              <View 
                style={{
                  width: 1000,
                  height: 1000
                }}
              />
          </Animated.ScrollView>
        </>
      }
      {showEditTable && 
        <EditTable useCanvasHelpers={useCanvasHelpers} useTableToolHelpers={helpers}/>
      }
      {showCheckTools && 
        <CheckTools useCanvasHelpers={useCanvasHelpers} useTableToolHelpers={helpers}/>
      }
      {showRadioTools && 
        <RadioTools useCanvasHelpers={useCanvasHelpers} useTableToolHelpers={helpers}/>
      }
    </>
  )
}

export default TableTools