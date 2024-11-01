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
import EcoEditTable from "../../../assets/icons/EcoEditTable.svg"
import EcoBack from "../../../../assets/EcoBackArrow.svg"
import EcoMinus from "../../../assets/icons/EcoMinus.svg"
import EcoPlus from "../../../assets/icons/EcoPlus.svg"
import { useState } from "react"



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
    showEditTable, setShowEditTable,




    handleEditElement,
    handleMergeCells, 
    handleEditTable,
  } = useCanvasHelpers 
  const keyboardHeight = useKeyboard()
  const [columnCount, setColumnCount] = useState(Object.keys(selected).filter((key => key.startsWith("column_"))).length)
  const [rowCount, setRowCount] = useState(Object.keys(selected).filter((key => key.startsWith("row_"))).length)

  return (
    <>
      <ScrollView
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
        <TouchableOpacity
          onPress={() => setShowEditTable(true)}
        >
          <EcoEditTable height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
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
          onPress={() => setShowTextOptions(true)}
        >
          <EcoTextOptions height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selected.elementID, "bold", selected.bold ? false : true)}
        >
          <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selected.elementID, "italic", selected.italic ? false : true)}
        >
          <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selected.elementID, "underline", selected.underline ? false : true)}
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
          onPress={() => handleEditElement(selected.elementID, "highlighted", selected.highlighted ? [...selected.highlighted, selectedText] : [selectedText])}
        >
          <EcoHighlight height={getResponsiveHeight(14)} width={getResponsiveWidth(14)} />
        </TouchableOpacity>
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
          onPress={() => handleEditElement(selected.elementID, "textAlignment", "left")}
        >
          <EcoLeftAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        </Pressable>
      </ScrollView>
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
    </>
  )
}

export default TableTools