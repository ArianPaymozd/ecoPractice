import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, Touchable, TouchableOpacity, View } from "react-native"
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
import { useState } from "react"



const RadioTools = ({useCanvasHelpers}) => {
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
    editingRadio, setEditingRadio,
		focused, setFocused,
    showFontOptions, setShowFontOptions,




    handleEditElement,
    handleEditElementText,
    handleRemoveRadioOption,
    handleAddRadioOption,

  } = useCanvasHelpers 

  const keyboardHeight = useKeyboard()
  const [focusedItem, setFocusedItem] = useState(null)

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
							marginTop: getResponsiveHeight(72),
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
						toggler={() => setEditingRadio(false)}
					>
						<ScrollView 
              style={{
                paddingHorizontal: getResponsiveWidth(16),
                maxHeight: 4 * getResponsiveHeight(62) + getResponsiveHeight(156),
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
									return (
										<View style={{
											flexDirection: 'row',
											alignItems: 'center',
											paddingVertical: getResponsiveHeight(20),
											borderColor: '#5a5a5a',
											borderBottomWidth: 1,
											
										}}>
											<TouchableOpacity
												onPress={() => handleRemoveRadioOption(count, selected.elementID)}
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
												onChangeText={(text) => handleEditElementText(`radio_${count}_label`, text, selected.elementID)}
												numberOfLines={1}
                        onFocus={() => setFocusedItem(count)}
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
				<TouchableOpacity
					onPress={() => handleAddRadioOption(selected.elementID)}
				>
					<EcoAddOption 
						height={getResponsiveHeight(21)} 
						width={getResponsiveWidth(21)} 
					/>
				</TouchableOpacity>
        {focusedItem &&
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
              onPress={() => {setShowTextOptions(true)}}
            >
              <EcoTextOptions height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleEditElement(`radio_${focusedItem}_bold`, selected[`radio_${focusedItem}_bold`] ? false : true, selected.elementID)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleEditElement(`radio_${focusedItem}_italic`, selected[`radio_${focusedItem}_italic`] ? false : true, selected.elementID)}
            >
              <EcoItalics height={getResponsiveHeight(14)} width={getResponsiveWidth(12)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(24),
              }}
              onPress={() => handleEditElement(`radio_${focusedItem}_underline`, selected[`radio_${focusedItem}_underline`] ? false : true, selected.elementID)}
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
              onPress={() => handleEditElement(`radio_${focusedItem}_bold`, selected[`radio_${focusedItem}_bold`] ? false : true, selected.elementID)}
            >
              <EcoBold height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(`radio_${focusedItem}_italic`, selected[`radio_${focusedItem}_italic`] ? false : true, selected.elementID)}
            >
              <EcoItalics height={getResponsiveHeight(15)} width={getResponsiveWidth(11)} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginLeft: getResponsiveWidth(48),
              }}
              onPress={() => handleEditElement(`radio_${focusedItem}_underline`, selected[`radio_${focusedItem}_underline`] ? false : true, selected.elementID)}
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
            <TouchableOpacity
              onPress={() => {setShowFontOptions(true); setShowTextOptions(false)}}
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
                {selected[`radio_${focusedItem}_font`] || "Arial"}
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
                onPress={() => handleEditElement(`radio_${focusedItem}_size`, selected[`radio_${focusedItem}_size`] - 1, selected.elementID)}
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
                {selected[`radio_${focusedItem}_size`]}
              </Text>
              <TouchableOpacity
                style={{
                  marginLeft: getResponsiveWidth(24),
                  transform: [{ rotate: "90deg" }]
                }}
                onPress={() => handleEditElement(`radio_${focusedItem}_size`, selected[`radio_${focusedItem}_size`] + 1, selected.elementID)}
              >
                <EcoBack height={getResponsiveHeight(15)} width={getResponsiveWidth(15)} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      }
      {
        showFontOptions &&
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
          
        </View>
      }
				</>
			}
    </>
  )
}

export default RadioTools