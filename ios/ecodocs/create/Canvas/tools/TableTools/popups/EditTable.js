import { Text, TouchableOpacity, View } from "react-native"
import EcoBack from "../../../../../../assets/EcoBackArrow.svg"
import EcoMinus from "../../../../../assets/icons/EcoMinus.svg"
import EcoPlus from "../../../../../assets/icons/EcoPlus.svg"
import { useEffect, useState } from "react"
import { useUniversalState } from "../../../../../../Context"
import { useGlobalState } from "../../../../../Context"
import SlideUp from "../../../../../../universalComponents/SlideUp"



const EditTable = ({useCanvasHelpers, useTableToolHelpers}) => {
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
    showEditTable, setShowEditTable,
    selectedCell, setSelectedCell,



    handleEditTable,
  } = useCanvasHelpers 
  const {
    columnCount, setColumnCount,
    rowCount, setRowCount,
    showCheckTools, setShowCheckTools,
    showRadioTools, setShowRadioTools,
    selectedElement, setSelectedElement,



    keyboardHeight,
  } = useTableToolHelpers

  

  return (
    <SlideUp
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
              onPress={() => setColumnCount(columnCount === 1 ? columnCount : columnCount - 1)}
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
              onPress={() => setRowCount(rowCount === 1 ? rowCount : rowCount - 1)}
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
    </SlideUp>
  )
}

export default EditTable