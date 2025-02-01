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
import Animated, { runOnJS, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import { useEffect } from "react"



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
    showFontOptions, setShowFontOptions,
    selectedText, setSelectedText,
    focused, setFocused,



    nativeFonts,
    nonNativeFonts,




    handleEditElement,
    handleEditNonNativeFontAttribute
  } = useCanvasHelpers 
  const keyboardHeight = useKeyboard()
  const height = useSharedValue(0)
  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)

  const heightStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(-height.value) }]
  }))

  useEffect(() => {
    height.value = keyboardHeight
  }, [keyboardHeight])


  const handleChangeFont = (font) => {
    if (!nonNativeFonts.includes(font)) {
      handleEditElement("font", font, selected.elementID)
    } else {
      if (selected.bold) font += "-Bold"
      if (selected.italic) font += "-Italic"
      handleEditElement("font", font, selected.elementID)
    }
  }

  const handleChangeTextAttribute = (attribute, value) => {
    let font = selected.font.split("-")[0]
    if (!nonNativeFonts.includes(font)) {
      handleEditElement(attribute, value, selected.elementID)
    } else {
      if ((attribute === "bold" && value) || (attribute !== "bold" && selected.bold)) font += "-Bold"
      if ((attribute === "italic" && value) || (attribute !== "italic" && selected.italic)) font += "-Italic"
      handleEditNonNativeFontAttribute(attribute, value, font, selected.elementID)
    }
  }


  return (
    <>
      <AnimatedTouchable
        style={[{
          position: "absolute",
          right: getResponsiveWidth(16),
          bottom: getResponsiveHeight(91),
          height: getResponsiveHeight(40),
          width: getResponsiveWidth(40),
          backgroundColor: "#2A2A2A",
          borderRadius: 50,
          justifyContent: "center",
          alignItems: "center",
        }, heightStyle]}
        onPress={() => setFocused(prev => !prev)}
      >
        <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
      </AnimatedTouchable>
      <Animated.ScrollView
        style={[{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: getResponsiveWidth(390),
          height: getResponsiveHeight(75),
          backgroundColor: "#2A2A2A",
          zIndex: 20,
          paddingTop: getResponsiveHeight(20),
        }, heightStyle]}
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
          onPress={() => handleChangeTextAttribute("bold", selected.bold ? false : true)}
        >
          <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleChangeTextAttribute("italic", selected.italic ? false : true)}
        >
          <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement("underline", selected.underline ? false : true, selected.elementID)}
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
        {/* <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
        >
          <EcoAnnotate height={getResponsiveHeight(17)} width={getResponsiveWidth(17)} />
        </TouchableOpacity> */}
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(16),
          }}
          onPress={() => handleEditElement("highlighted", selected.highlighted ? [...selected.highlighted, selectedText] : [selectedText], selected.elementID)}
        >
          <EcoHighlight height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
          {console.log(selectedText)}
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
          onPress={() => handleEditElement("align", "left", selected.elementID)}
        >
          <EcoLeftAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement("align", "center", selected.elementID)}
        >
          <EcoCenterAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement("align", "right", selected.elementID)}
        >
          <EcoRightAlign height={getResponsiveHeight(15)} width={getResponsiveWidth(17)} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement("vAlign", "flex-start", selected.elementID)}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontFamily: "Poppins-Medium",
              fontSize: getResponsiveHeight(15),
            }}
          >
            T
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement("vAlign", "center", selected.elementID)}
        >
        <Text
          style={{
            color: "#FFFFFF",
            fontFamily: "Poppins-Medium",
            fontSize: getResponsiveHeight(15),
          }}
        >
          C
        </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            marginLeft: getResponsiveWidth(24),
          }}
          onPress={() => handleEditElement("vAlign", "flex-end", selected.elementID)}
        >
        <Text
          style={{
            color: "#FFFFFF",
            fontFamily: "Poppins-Medium",
            fontSize: getResponsiveHeight(15),
          }}
        >
          B
        </Text>
        </TouchableOpacity>
        </Pressable>
      </Animated.ScrollView>
      {
        showTextOptions && 
        <Animated.View
          style={[{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: getResponsiveWidth(390),
            // height: getResponsiveHeight(324),
            backgroundColor: "#2A2A2A",
            zIndex: 20,
            paddingTop: getResponsiveHeight(28),
            paddingBottom: getResponsiveHeight(28),
            paddingHorizontal: getResponsiveWidth(16),
          }, heightStyle]}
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
              onPress={() => handleChangeTextAttribute("bold", selected.bold ? false : true)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleChangeTextAttribute("italic", selected.italic ? false : true)}
            >
              <EcoItalics height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement("underline", selected.underline ? false : true, selected.elementID)}
            >
              <EcoUnderline height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => {setFocused(false); setShowFontOptions(true)}}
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
                {selected.font.split("-")[0]}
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
          </TouchableOpacity>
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
                onPress={() => handleEditElement("fontSize", selected.fontSize - 1, selected.elementID)}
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
                onPress={() => handleEditElement("fontSize", selected.fontSize + 1, selected.elementID)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
            </View>
          </View>
          {/* <View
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
          </View> */}
        </Animated.View>
      }
      {
        showFontOptions && 
        <SlideUp
          zIndex={35} 
          avoid={true}
          offset={100}
          toggler={() => setShowFontOptions(false)}
        >
          <View
            style={{
              height: getResponsiveHeight(399),
              width: deviceWidth,
              backgroundColor: "#1E1E1E",
              paddingHorizontal: getResponsiveWidth(16),
              paddingTop: getResponsiveHeight(28),
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                borderBottomColor: "#5A5A5A",
                borderBottomWidth: 1,
                paddingBottom: getResponsiveHeight(20),
              }}
            >
              <TouchableOpacity
                hitSlop={getResponsiveHeight(10)}
                onPress={() => setShowFontOptions(false)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
              <Text
                style={{
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                  fontSize: getResponsiveHeight(18),
                  marginLeft: getResponsiveWidth(20),
                }}
              >
                Font
              </Text>
            </View>
            <ScrollView
              style={{
                height: getResponsiveHeight(296),
              }}
            >
              {
                [...nativeFonts, ...nonNativeFonts].sort((a, b) => a.toLowerCase() - b.toLowerCase()).map((font, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleChangeFont(font)}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        borderBottomColor: "#5A5A5A",
                        borderBottomWidth: 1,
                        height: getResponsiveHeight(55),
                      }}
                    >
                      <Text
                        style={{
                          color: "#F1F1F1",
                          fontFamily: font,
                          fontSize: getResponsiveHeight(15),
                        }}
                      >
                        {font}
                      </Text>
                    </TouchableOpacity>
                  )
                })
              }
              <View 
                style={{
                  height: getResponsiveHeight(55),
                }}
              />
            </ScrollView>
          </View>
        </SlideUp>
      }
    </>
  )
}

export default TextTools