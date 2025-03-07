import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, Touchable, TouchableOpacity, View } from "react-native"
import SlideUp from "../../../../universalComponents/SlideUp"
import { useUniversalState } from "../../../../Context"
import EcoTextOptions from "../../../assets/icons/EcoTextOptions.svg"
import EcoEdit from "../../../assets/icons/EcoEdit.svg"
import EcoBold from "../../../assets/icons/EcoBold.svg"
import EcoItalics from "../../../assets/icons/EcoItalics.svg"
import EcoUnderline from "../../../assets/icons/EcoUnderline.svg"
import EcoCheck from "../../../assets/icons/EcoCheck.svg"
import EcoTrashCan from "../../../assets/icons/EcoTrashCan.svg"
import EcoUndo from "../../../assets/icons/EcoUndo.svg"
import EcoRedo from "../../../assets/icons/EcoRedo.svg"
import EcoAddOption from "../../../assets/icons/EcoAddOption.svg"
import EcoDeleteTick from "../../../assets/icons/EcoDeleteTick.svg"
import EcoBack from "../../../../assets/EcoBackArrow.svg"
import { useGlobalState } from "../../../Context"
import { useState, useEffect } from "react"



const RadioTools = ({useCanvasHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    useKeyboard,
    isTablet,
  } = useUniversalState()


  const {
    selected, setSelected,
    showTextOptions, setShowTextOptions,
    selectedText, setSelectedText,
    editingRadio, setEditingRadio,
		focused, setFocused,
    showFontOptions, setShowFontOptions,


    nativeFonts,
    nonNativeFonts,
    resizeWidth,
    resizeHeight,




    handleEditElement,
    handleEditElementText,
    handleRemoveRadioOption,
    handleAddRadioOption,
    handleEditNonNativeFontAttribute,
    handleUnselectElement,

  } = useCanvasHelpers 

  const keyboardHeight = useKeyboard()
  const [focusedItem, setFocusedItem] = useState(null)
  const [keyboardOpen, setKeyboardOpen] = useState(false);

	const circleMargin = isTablet ? getResponsiveTabletWidth(12) : getResponsiveWidth(12)

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardOpen(true);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOpen(false);
    });

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleChangeSize = (size) => {
    if (!focusedItem) {
      let i = 0
      let newElement = {...selected}
      while (selected[`radio_${i}_size`] !== undefined) {
        newElement[`radio_${i}_size`] = size
        i++
      }
      handleEditElement(`radio_${i}_size`, size, selected.elementID, true, newElement)
    } else {
      handleEditElement(`radio_${focusedItem}_size`, size, selected.elementID)
    }
  }

  const handleChangeFont = (font) => {
    const key = `radio_${focusedItem}_font`
    if (!nonNativeFonts.includes(font)) {
      if (!focusedItem) {
        let i = 0
        let newElement = {...selected}
        while (selected[`radio_${i}_font`] !== undefined) {
          newElement[`radio_${i}_font`] = font
          i++
        }
        handleEditElement(`radio_${i}_font`, font, selected.elementID, true, newElement)
      } else {
        handleEditElement(key, font, selected.elementID)
      }
    } else {
      if (!focusedItem) {
        let i = 0
        let newElement = {...selected}
        while (selected[`radio_${i}_font`] !== undefined) {
          let newFont = font
          if (selected[`radio_${i}_bold`]) newFont += "-Bold"
          if (selected[`radio_${i}_italic`]) newFont += "-Italic"
          newElement[`radio_${i}_font`] = newFont
          i++
        }
        handleEditElement(`radio_${i}_font`, font, selected.elementID, true, newElement)
      } else {
        if (selected[`radio_${focusedItem}_bold`]) font += "-Bold"
        if (selected[`radio_${focusedItem}_italic`]) font += "-Italic"
        handleEditElement(key, font, selected.elementID)
      }
    }
  }

  const handleChangeTextAttribute = (attribute, value) => {
    let font = focusedItem ? selected[`radio_${focusedItem}_font`].split("-")[0] : selected[`radio_0_font`].split("-")[0]
    const changedAttribute = attribute.split("_")[2]
    if (!nonNativeFonts.includes(font)) {
      if (!focusedItem) {
        const status = Object.keys(selected).filter(key => key.startsWith('radio_') && key.endsWith(changedAttribute)).some(key => !selected[key])
        let i = 0
        let newElement = {...selected}
        while (selected[`radio_${i}_${changedAttribute}`] !== undefined) {
          newElement[`radio_${i}_${changedAttribute}`] = status
          i++
        }
        handleEditElement(`radio_${i}_${changedAttribute}`, status, selected.elementID, true, newElement)
      } else {
        handleEditElement(attribute, value, selected.elementID)
      }
    } else {
      if (!focusedItem) {
        const status = Object.keys(selected).filter(key => key.startsWith('radio_') && key.endsWith(changedAttribute)).some(key => !selected[key])
        let i = 0
        let newElement = {...selected}
        while (selected[`radio_${i}_${changedAttribute}`] !== undefined) {
          let newFont = font
          if ((changedAttribute === `bold` && status) || (changedAttribute !== `bold` && selected[`radio_${i}_bold`])) newFont += "-Bold"
          if ((changedAttribute === `italic` && status) || (changedAttribute !== `italic` && selected[`radio_${i}_italic`])) newFont += "-Italic"
          newElement[`radio_${i}_${changedAttribute}`] = status
          newElement[`radio_${i}_font`] = newFont
          console.log(i, newFont)
          i++
        }
        handleEditNonNativeFontAttribute(`radio_${i}_${changedAttribute}`, status, font, selected.elementID, `radio_${i}_font`, true, newElement)
      } else {
        if ((attribute === `radio_${focusedItem}_bold` && value) || (attribute !== `radio_${focusedItem}_bold` && selected[`radio_${focusedItem}_bold`])) font += "-Bold"
        if ((attribute === `radio_${focusedItem}_italic` && value) || (attribute !== `radio_${focusedItem}_italic` && selected[`radio_${focusedItem}_italic`])) font += "-Italic"
        handleEditNonNativeFontAttribute(attribute, value, font, selected.elementID, `radio_${focusedItem}_font`)
      }
      
    }
  }

  return (
    <>
			{!editingRadio ? 
				<View style={{
					position: "absolute",
					backgroundColor: '#1e1e1e',
					width: '100%',
					height: getResponsiveHeight(198),
					bottom: 0,
				}}>
					<View
						style={{
							alignItems: 'center',
							marginTop: getResponsiveHeight(56),
						}}
					>
						<TouchableOpacity
							onPress={() => setEditingRadio(true)}
							style={{
								width: getResponsiveHeight(60),
								height: getResponsiveHeight(60),
								alignItems: 'center',
								justifyContent: 'center',
								backgroundColor: '#404040',
								borderRadius: 99999,
							}}
						>
							<EcoEdit 
								height={getResponsiveHeight(26)}
								width={getResponsiveHeight(26)}
							/>
						</TouchableOpacity>
					</View>
				</View>
				:
				<>
					<View style={{
						paddingHorizontal: getResponsiveWidth(16),
						backgroundColor: '#000000',
					}}
						zIndex={40}
					>
						<View style={{
							justifyContent: 'space-between',
							flexDirection: 'row',
							marginTop: getResponsiveHeight(60),
							paddingBottom: getResponsiveHeight(24),
						}}
						>
							<TouchableOpacity 
								onPress={() => setEditingRadio(false)}
							>
								<EcoCheck 
									stroke='#76b1cc'
								/>
							</TouchableOpacity>
							{/* <View style={{
								flexDirection: 'row',
							}}>
								<TouchableOpacity>
									<EcoUndo />
								</TouchableOpacity>

								<TouchableOpacity style={{
									marginLeft: getResponsiveWidth(30),
								}}>
									<EcoRedo />
								</TouchableOpacity>

								<TouchableOpacity style={{
									marginLeft: getResponsiveWidth(30),
								}}>
									<EcoTrashCan />
								</TouchableOpacity>
							</View> */}
						</View>
					</View>

          <SlideUp 
            zIndex={35} 
            avoid={true}
            offset={-20}
            toggler={() => {setEditingRadio(false); handleUnselectElement()}}
          >
            <ScrollView 
              style={{
                paddingHorizontal: getResponsiveWidth(16),
                maxHeight: keyboardOpen ? 
                2 * getResponsiveHeight(62) + getResponsiveHeight(200)
                :
                4 * getResponsiveHeight(62) + getResponsiveHeight(156),
              }}>
              <Pressable>
              { Object.keys(selected).filter(key => key.startsWith('radio_') && key.endsWith('_label')).map((element, index) => {
                  const count = element.split('_')[1]
                  const label = selected[`radio_${count}_label`]
                  const bold = selected[`radio_${count}_bold`]
                  const italic = selected[`radio_${count}_italic`]
                  const underline = selected[`radio_${count}_underline`]
                  const font = selected[`radio_${count}_font`]
                  const size = selected[`radio_${count}_size`]
                  const optionAmount = Object.keys(selected).filter(key => key.startsWith("radio_") && key.endsWith("_label")).length
                  return (
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: getResponsiveHeight(20),
                      borderColor: '#5a5a5a',
                      borderBottomWidth: 1,
                      
                    }}>
                      {!selected.conditional && <TouchableOpacity
                        onPress={() => handleRemoveRadioOption(count, selected.elementID)}
                        style={{
                          marginRight: getResponsiveWidth(16),
                        }}
                      >
                        <EcoDeleteTick 
                          height={getResponsiveHeight(23)}
                          width={getResponsiveWidth(23)}	
                        />
                      </TouchableOpacity>}
                      
                      <TextInput
                        style={{
                          width: "100%",
                          color: '#f1f1f1',
                          fontSize: getResponsiveHeight(16),
                          fontFamily: font,
                          fontSize: size,
                          fontWeight: bold ? "bold" : "normal",
                          fontStyle: italic ? "italic" : "normal",
                          borderBottomWidth: underline ? 1 : 0,
                          borderBottomColor: underline ? '#f1f1f1' : 'transparent',
                        }}
                        placeholder={`Option ${parseInt(count) + 1}`}
                        placeholderTextColor='rgba(204,204,204,0.7)'
                        value={label}
                        onChangeText={(text) => handleEditElementText(`radio_${count}_label`, text, selected.elementID)}
                        numberOfLines={1}
                        onFocus={() => setFocusedItem(count)}
                        onBlur={() => setFocusedItem(null)}
                        keyboardAppearance='dark'
                        onContentSizeChange={(e) => {
                          const circleWidth = resizeHeight.value / (optionAmount * 2) + circleMargin + 2
                          const contentWidth = e.nativeEvent.contentSize.width + size
                          const maxWidth = resizeWidth.value - circleWidth
                          if (contentWidth > maxWidth && maxWidth > contentWidth - size) {
                            resizeWidth.value = contentWidth + circleWidth
                          }
                        }}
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
            <View style={{marginBottom: showTextOptions ? getResponsiveHeight(100) : 0}}/>
          </SlideUp>

			{!focused && <TouchableOpacity
        style={{
          position: "absolute",
          right: getResponsiveWidth(16),
          bottom: getResponsiveHeight(91),
          height: getResponsiveHeight(40),
          width: getResponsiveWidth(40),
          backgroundColor: "#2A2A2A",
          borderRadius: 50,
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={() => setFocused(true)}
      >
        <EcoEdit height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
      </TouchableOpacity>}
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
				{!selected.conditional && <TouchableOpacity
					onPress={() => handleAddRadioOption(selected.elementID)}
				>
					<EcoAddOption 
						height={getResponsiveHeight(21)} 
						width={getResponsiveWidth(21)} 
					/>
				</TouchableOpacity>}
        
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
              onPress={() => {setShowTextOptions(true); Keyboard.dismiss()}}
            >
              <EcoTextOptions height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleChangeTextAttribute(`radio_${focusedItem}_bold`, selected[`radio_${focusedItem}_bold`] ? false : true)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleChangeTextAttribute(`radio_${focusedItem}_italic`, selected[`radio_${focusedItem}_italic`] ? false : true)}
            >
              <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleChangeTextAttribute(`radio_${focusedItem}_underline`, selected[`radio_${focusedItem}_underline`] ? false : true)}
            >
              <EcoUnderline height={getResponsiveHeight(15)} width={getResponsiveWidth(12)} />
            </TouchableOpacity>
          
          </>
        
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
            height: getResponsiveHeight(190),
            backgroundColor: "#2A2A2A",
            zIndex: 20,
            paddingTop: getResponsiveHeight(20),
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
              paddingBottom: getResponsiveHeight(16),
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
                marginLeft: getResponsiveWidth(36),
              }}
              onPress={() => handleChangeTextAttribute(`radio_${focusedItem}_bold`, selected[`radio_${focusedItem}_bold`] ? false : true)}
            >
              <EcoBold height={getResponsiveHeight(17)} width={getResponsiveWidth(15)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(32),
              }}
              onPress={() => handleChangeTextAttribute(`radio_${focusedItem}_italic`, selected[`radio_${focusedItem}_italic`] ? false : true)}
            >
              <EcoItalics height={getResponsiveHeight(17)} width={getResponsiveWidth(14)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(32),
              }}
              onPress={() => handleChangeTextAttribute(`radio_${focusedItem}_underline`, selected[`radio_${focusedItem}_underline`] ? false : true)}
            >
              <EcoUnderline height={getResponsiveHeight(17)} width={getResponsiveWidth(14)} />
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
            <TouchableOpacity
              onPress={() => {setShowFontOptions(true); setShowTextOptions(false); Keyboard.dismiss()}}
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
                {!selected[`radio_${focusedItem}_font`] ? focusedItem ? 'Arial' : selected[`radio_0_font`] : selected[`radio_${focusedItem}_font`].split("-")[0]}
              </Text>
              <View
                style={{
                  marginLeft: getResponsiveWidth(20),
                  transform: [{ rotate: "180deg" }]
                }}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </View>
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
                onPress={() => handleChangeSize(selected[`radio_${focusedItem ? focusedItem : 0}_size`] - 1)}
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
                {focusedItem ? selected[`radio_${focusedItem}_size`] : selected[`radio_0_size`]}
              </Text>
              <TouchableOpacity
                style={{
                  marginLeft: getResponsiveWidth(24),
                  transform: [{ rotate: "90deg" }]
                }}
                onPress={() => handleChangeSize(selected[`radio_${focusedItem ? focusedItem : 0}_size`] + 1)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      }
      {
        showFontOptions && 
        <SlideUp
          zIndex={40} 
          avoid={true}
          //offset={100}
          toggler={() => {setShowFontOptions(false); setShowTextOptions(true)}}
        >
          <View
            style={{
              height: getResponsiveHeight(480),
              width: deviceWidth,
              backgroundColor: "#1E1E1E",
              paddingHorizontal: getResponsiveWidth(16),
              paddingTop: getResponsiveHeight(20),
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                borderBottomColor: "#5A5A5A",
                borderBottomWidth: 1,
                paddingBottom: getResponsiveHeight(16),
              }}
            >
              <TouchableOpacity
                hitSlop={getResponsiveHeight(10)}
                onPress={() => {setShowFontOptions(false); setShowTextOptions(true)}}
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
                height: getResponsiveHeight(320),
              }}
            >
              {
                [...nativeFonts, ...nonNativeFonts].sort((a, b) => a.toLowerCase() - b.toLowerCase()).map((font, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => {handleChangeFont(font); setShowFontOptions(false); setShowTextOptions(true)}}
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
			}
    </>
  )
}

export default RadioTools