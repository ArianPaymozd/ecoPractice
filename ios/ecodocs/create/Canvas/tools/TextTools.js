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
import EcoEdit from "../../../assets/icons/EcoEdit.svg"



const TextTools = ({useCanvasHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    useKeyboard
  } = useUniversalState()

  const {
    selected,
    showTextOptions, setShowTextOptions,
    selectedText, setSelectedText,
    focused, setFocused,




    handleEditElement,
  } = useCanvasHelpers 
  const keyboardHeight = useKeyboard()

  return (
    <>
      <TouchableOpacity
        style={{
          position: "absolute",
          right: getResponsiveWidth(16),
          bottom: getResponsiveHeight(91) + keyboardHeight,
          height: getResponsiveHeight(40),
          width: getResponsiveWidth(40),
          backgroundColor: "#2A2A2A",
          borderRadius: 50,
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={() => setFocused(prev => !prev)}
      >
        <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
      </TouchableOpacity>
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
      >
        <Pressable
          style={{
            flexDirection: "row",
            paddingHorizontal: getResponsiveWidth(24),
          }}
        >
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
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selected.elementID, "textAlignment", "center")}
        >
          <EcoCenterAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selected.elementID, "textAlignment", "right")}
        >
          <EcoRightAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement(selected.elementID, "textAlignment", "justify")}
        >
          <EcoBlockAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        </Pressable>
      </ScrollView>
      {
        showTextOptions && 
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: getResponsiveWidth(390),
            height: getResponsiveHeight(324),
            backgroundColor: "#2A2A2A",
            zIndex: 20,
            paddingTop: getResponsiveHeight(28),
            paddingHorizontal: getResponsiveWidth(16),
          }}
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
              onPress={() => handleEditElement(selected.elementID, "bold", selected.bold ? false : true)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(selected.elementID, "italic", selected.italic ? false : true)}
            >
              <EcoItalics height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(selected.elementID, "underline", selected.underline ? false : true)}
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
                {selected.font}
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
                onPress={() => handleEditElement(selected.elementID, "fontSize", selected.fontSize - 1)}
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
                {selected.fontSize || 0}
              </Text>
              <TouchableOpacity
                style={{
                  marginLeft: getResponsiveWidth(24),
                  transform: [{ rotate: "90deg" }]
                }}
                onPress={() => handleEditElement(selected.elementID, "fontSize", selected.fontSize + 1)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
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
              Text Color
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: selected.color,
                  height: getResponsiveHeight(21),
                  width: getResponsiveWidth(21),
                  borderRadius: 2,
                  borderColor: "#9A9A9A",
                  borderWidth: 1,
                }}
              />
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
              Highlight Color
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
                {selected.highlightColor || "None"}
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
        </View>
      }
    </>
  )
}

export default TextTools