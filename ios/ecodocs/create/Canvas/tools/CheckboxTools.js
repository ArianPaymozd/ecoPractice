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



const CheckboxTools = ({useCanvasHelpers}) => {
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
    editingCheckbox, setEditingCheckbox,
		checkboxData, setCheckboxData,
		optionCount, setOptionCount,
		focused, setFocused,




    handleEditElement,
		handleAddCheckboxOption,
		handleRemoveCheckboxOption,
    handleCheckBox,

  } = useCanvasHelpers 
  const keyboardHeight = useKeyboard()

  return (
    <>
			{!editingCheckbox ? 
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
							onPress={() => setEditingCheckbox(true)}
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
								onPress={() => setEditingCheckbox(false)}
							>
								<EcoCheck 
									stroke='#76b1cc'
								/>
							</TouchableOpacity>
							<View style={{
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
							</View>
						</View>
					</View>
					<SlideUp 
						zIndex={35} 
						avoid={true} 
						toggler={() => setEditingCheckbox(false)}
					>
						<ScrollView 
              style={{
                paddingHorizontal: getResponsiveWidth(16),
                paddingTop: getResponsiveHeight(24),
                maxHeight: 9 * getResponsiveHeight(62) + getResponsiveHeight(156),
              }}>
							<Pressable>
                <TextInput
                  style={{
                    color: '#f1f1f1',
                    fontSize: getResponsiveHeight(16),
                    paddingBottom: getResponsiveHeight(16),
                  }}
                  placeholder='Title'
                  placeholderTextColor='rgba(204,204,204,0.7)'
                  value={selected['check_title']}
                  onChangeText={(e) => handleCheckBox('check_title', e, selected.elementID)}
                  numberOfLines={1}
                />
								{Object.keys(selected).filter(key => key.startsWith('check_') && key.endsWith('_label')).map((element, index) => {
									const count = index
									return (
										<View style={{
											flexDirection: 'row',
											alignItems: 'center',
											paddingVertical: getResponsiveHeight(20),
											borderColor: '#5a5a5a',
											borderTopWidth: 1,
											
										}}>
											<TouchableOpacity
												onPress={() => handleRemoveCheckboxOption(count, selected.elementID)}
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
												placeholder="Empty"
												placeholderTextColor='rgba(204,204,204,0.7)'
												value={selected[`check_${count}_label`]}
												onChangeText={(text) => handleCheckBox(`check_${count}_label`, text, selected.elementID)}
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
					onPress={() => handleAddCheckboxOption(selected.elementID)}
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
        </View>
      }
				</>
			}
    </>
  )
}

export default CheckboxTools