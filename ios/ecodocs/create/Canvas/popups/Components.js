import { TextInput, TouchableOpacity, View, Text, ScrollView, Pressable } from "react-native"
import SlideUp from "../../../../universalComponents/SlideUp"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import EcoSearch from "../../../assets/icons/EcoSearch.svg"
import EcoPin from "../../../assets/icons/EcoPin.svg"
import EcoImageUpload from "../../../assets/icons/EcoImageUpload.svg"
import EcoEmptyPic from "../../../assets/icons/EcoEmptyPic.svg"
import EcoPaintBrush from "../../../assets/icons/EcoPaintBrush.svg"
import EcoSlider1 from "../../../assets/icons/EcoSlider1.svg"
import { useUniversalState } from "../../../../Context"
import { fonts } from "@rneui/base"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import TextComponent from "../elements/Text"
import TextInputComponent from "../elements/TextInput"
import TableComponent from "../elements/Table"
import HorizontalLine from "../elements/HorizontalLine"
import Checkbox from "../elements/Checkbox"
import { useGlobalState } from "../../../Context"
import SvgButton from "../../../../ecoUI/SvgButton"


const Components = ({useCanvasHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowComponentsSlideup,
    setShowPageSlideup,
    editingTable,
    selected,
    componentSearch, setComponentSearch,
    filteredComponents, setFilteredComponents,


    tableOptions,



    elementTypes,



    styles,
    handleAddElement,
    handleComponentSearch,

  } = useCanvasHelpers

  const returnElement = (element) => {
    if (element.elementType === "text") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(66.15),
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(19.5),
              fontFamily: 'Arial',
              color: 'white',
            }}
          >
            Text
          </Text>
        </View>
      )
    }
    if (element.elementType === "singleLineText") {
      return (
          <View
            style={{
              width: getResponsiveWidth(139),
              height: getResponsiveHeight(25),
              borderRadius: 4,
              borderBottomWidth: 1.25,
              borderColor: 'rgba(200,200,200,0.8)',
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(12),
                fontFamily: 'Arial',
                color: '#F1F1F1',
                fontStyle: 'italic',
              }}
            >
              Text
            </Text>
          </View>
      )
    }
    if (element.elementType === "multiLineText") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(66.15),
            backgroundColor: '#363636',
            borderRadius: 4,
            padding: getResponsiveHeight(10),
            borderColor: '#c6c6c6',
            borderWidth: 1
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(11),
              fontFamily: 'Arial',
              color: '#f1f1f1',
              fontStyle: 'italic',
            }}
          >
            Text
          </Text>
        </View>
      )
    }
    if (element.elementType === "radio") {
      return (
          <View
            style={{
              flexDirection: 'column',
            }}
          >
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <View style={{
                borderRadius: 999, 
                borderWidth: 1.5, 
                borderColor: '#c6c6c6',
                height: getResponsiveHeight(24),
                width: getResponsiveHeight(24),
              }}/>
              <Text style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Arial',
                color: 'white',
                marginLeft: getResponsiveWidth(8),
              }}>
                Label
              </Text>
            </View>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: getResponsiveHeight(20),
            }}>
              <View style={{
                borderRadius: 999, 
                borderWidth: 1.5, 
                borderColor: '#c6c6c6',
                height: getResponsiveHeight(24),
                width: getResponsiveHeight(24),
              }}/>
              <Text style={{
                fontSize: getResponsiveHeight(14),
                fontFamily: 'Arial',
                color: 'white',
                marginLeft: getResponsiveWidth(8),
              }}>
                Label
              </Text>
            </View>
          </View>
      )
    }
    if (element.elementType === "checkBox") {
      return (
        <View
        style={{
          flexDirection: 'column',
        }}
      >
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <View style={{
            borderRadius: 3.5, 
            borderWidth: 1.5, 
            borderColor: '#c6c6c6',
            height: getResponsiveHeight(22),
            width: getResponsiveHeight(22),
          }}/>
          <Text style={{
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Arial',
            color: 'white',
            marginLeft: getResponsiveWidth(8),
          }}>
            Label
          </Text>
        </View>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: getResponsiveHeight(20),
        }}>
          <View style={{
            borderRadius: 3.5, 
            borderWidth: 1.5, 
            borderColor: '#c6c6c6',
            height: getResponsiveHeight(22),
            width: getResponsiveHeight(22),
          }}/>
          <Text style={{
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Arial',
            color: 'white',
            marginLeft: getResponsiveWidth(8),
          }}>
            Label
          </Text>
        </View>
      </View>
      )
    }
    if (element.elementType === "verticalLine") {
      return (
          <View
            style={{
              width: 2,
              height: getResponsiveHeight(139),
              backgroundColor: 'rgba(200,200,200,0.8)',
            }}
          />
      )
    }
    if (element.elementType === "horizontalLine") {
      return (
          <View
            style={{
              width: getResponsiveWidth(139),
              height: 2,
              backgroundColor: 'rgba(200,200,200,0.8)',
            }}
          />
      )
    }
    if (element.elementType === "image") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(80),
            borderWidth: 1,
            borderColor: '#c6c6c6',
            borderRadius: 3, 
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <EcoEmptyPic 
            height={getResponsiveHeight(20)}
            fill={'#cccccc'}
          />
        </View>
      )
    }
    if (element.elementType === "consumerImage") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(100),
            borderWidth: 1.75,
            borderColor: 'rgba(200,200,200,0.8)',
            borderStyle: 'dashed',
            borderRadius: 5, 
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <EcoImageUpload 
            height={getResponsiveHeight(20)}
          />
          <Text
            style={{
              fontSize: getResponsiveHeight(11),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              marginTop: getResponsiveHeight(16),
            }}
          >
            Upload Image
          </Text>
        </View>
      )
    }
    if (element.elementType === 'drawing' ) {
      return (
        <View style={{
          width: getResponsiveWidth(100),
          backgroundColor: 'white',
          height: getResponsiveHeight(128),
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <EcoPaintBrush 
            stroke = '#000000'
            fill = '#000000'
            height={getResponsiveHeight(48)}
          />
        </View>
      )
    }
    if (element.elementType === "map") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(100),
            borderWidth: 2.25,
            borderColor: 'rgba(200,200,200,0.8)',
            borderStyle: 'dashed',
            borderRadius: 6, 
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <EcoPin 
            height={getResponsiveHeight(21)}
          />
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              marginTop: getResponsiveHeight(12),
            }}
          >
            Upload Map
          </Text>
        </View>
      )
    }
    if (element.elementType === "table") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(75),
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}
        >
          {
            Array(6).fill(0).map((_, i) => {
              return (
                <View
                  style={{
                    width: getResponsiveWidth(69),
                    height: getResponsiveHeight(25),
                    borderColor: '#F1F1F1',
                    borderTopWidth: i > 1 ? .5 : 1.2,
                    borderBottomWidth: i < 4 ? .5 : 1.2,
                    borderRightWidth: i % 2 === 0 ? .5 : 1.2,
                    borderLeftWidth: i % 2 === 1 ? .5 : 1.2,
                  }}
                />
              )
            })
          }
        </View>
      )
    }
    if (element.elementType === "slider") {
      return (
          <EcoSlider1
            height={getResponsiveHeight(15)}
          />
      )
    }
    if (element.elementType === "longitudeLatitude") {
      return (
        <View style={{
          alignItems: 'center',
          flexDirection: 'row',
        }}>
          <View style={{
            width: getResponsiveWidth(67),
            borderBottomColor: 'white',
            borderBottomWidth: 1,
            marginRight: getResponsiveWidth(8),
          }}>
            <Text style={{
              fontSize: getResponsiveHeight(11),
              fontFamily: 'Arial',
              fontStyle: 'italic',
              color: '#F1F1F1',
              paddingBottom: getResponsiveHeight(8),
            }}>
              Longitude
            </Text>
          </View>
          <View style={{
            width: getResponsiveWidth(67),
            borderBottomColor: 'white',
            borderBottomWidth: 1,
          }}>
            <Text style={{
              fontSize: getResponsiveHeight(11),
              fontFamily: 'Arial',
              fontStyle: 'italic',
              color: '#F1F1F1',
              paddingBottom: getResponsiveHeight(8),
            }}>
              Latitude
            </Text>
          </View>
        </View>
      )
    }
    if (element.elementType === "timestamp") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
          >
            HH:MM:SS AM/PM
          </Text>
        </View>
      )
    }
    if (element.elementType === "date") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
          >
            MM/DD/YYYY
          </Text>
        </View>
      )
    }
    if (element.elementType === "temperature") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
          >
            F°
          </Text>
        </View>
      )
    }
    if (element.elementType === "precipitation") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
          >
            Precipitation %
          </Text>
        </View>
      )
    }
    if (element.elementType === "windSpeed") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
          >
            Wind MPH
          </Text>
        </View>
      )
    }
    if (element.elementType === "wildlifeSearch") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(76),
            backgroundColor: '#363636',
            borderRadius: 4,
            padding: getResponsiveHeight(10),
            borderColor: '#c8c8c8',
            borderWidth: 1
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(11.5),
              fontFamily: 'Arial',
              color: '#f1f1f1',
              fontStyle: 'italic',
            }}
          >
            Wildlife search
          </Text>
        </View>
      )
    }
    // if (element.elementType === "plantSearch") {
    //   return (
    //     <View
    //       style={{
    //         width: getResponsiveWidth(139),
    //         height: getResponsiveHeight(76),
    //         backgroundColor: '#363636',
    //         borderRadius: 4,
    //         padding: getResponsiveHeight(10),
    //         borderColor: '#c8c8c8',
    //         borderWidth: 1
    //       }}
    //     >
    //       <Text
    //         style={{
    //           fontSize: getResponsiveHeight(11.5),
    //           fontFamily: 'Arial',
    //           color: '#f1f1f1',
    //           fontStyle: 'italic',
    //         }}
    //       >
    //       Plant search
    //       </Text>
    //     </View>
    //   )
    // }
    if (element.elementType === "windDirection") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
          >
            Wind Direction
          </Text>
        </View>
      )
    }
    if (element.elementType === "address") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
            numberOfLines={1}
          >
            Street, City, State, Zip, Country
          </Text>
        </View>
      )
    }
    if (element.elementType === "signature") {
      return (
        <View
          style={{
            width: getResponsiveWidth(139),
            height: getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Arial',
              color: '#F1F1F1',
              fontStyle: 'italic',
            }}
            numberOfLines={1}
          >
            Sign here
          </Text>
        </View>
      )
    }
  }

  return (
    <SlideUp 
      toggler={() => setShowComponentsSlideup(false)} 
      zIndex={25}
      offset={-400}
    >
      <View style={{
        paddingHorizontal: getResponsiveWidth(16),
      }}>
        <View
          style={{
            // position: 'relative',
            alignItems: 'center',
            flexDirection: 'row',
            marginTop: getResponsiveHeight(24),
          }}
        >
          <SvgButton
            onPress={() => setShowComponentsSlideup(false)}
          >
            <EcoBackArrow 
              height={getResponsiveHeight(16)} 
              width={getResponsiveWidth(12)} 
              style={{marginRight: getResponsiveWidth(4)}} 
            />
          </SvgButton>
          <TextInput 
            style={{
              width: getResponsiveWidth(326),
              height: getResponsiveHeight(40),
              marginLeft: getResponsiveWidth(16),
              paddingLeft: getResponsiveWidth(38),
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Lato-Regular',
              backgroundColor: '#0D0D0D',
              color: '#F1F1F1',
              borderColor: '#686868',
              borderWidth: 1,
              borderRadius: 4,
            }}
            placeholder='Search components'
            placeholderTextColor='#7C7C7C'
            value={componentSearch}
            onChangeText={handleComponentSearch}
          />
          <View
            style={{
              position: 'absolute',
              top: getResponsiveHeight(11),
              left: getResponsiveWidth(44),
            }}
          >
            <EcoSearch height={getResponsiveHeight(18)} width={getResponsiveWidth(18)} />
          </View>
        </View>

        {/* <View style={{
          marginTop: getResponsiveHeight(28),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity 
            style={{
              borderBottomWidth: 1.15,
              paddingBottom: getResponsiveHeight(12),
              borderBottomColor: '#ededed',
              width: getResponsiveWidth(171),
              alignItems: 'center',
            }}
          >
            <Text style={{
              fontSize: getResponsiveHeight(15),
              ...styles.semiBold,
            }}>
              Components
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setShowPageSlideup(true); 
              setShowComponentsSlideup(false);
            }}
            style={{
              borderBottomWidth: 0.5,
              paddingBottom: getResponsiveHeight(12),
              borderBottomColor: 'rgba(204,204,204,0.55)',
              width: getResponsiveWidth(171),
              alignItems: 'center',
            }}
          >
            <Text style={{
              ...styles.grayText,
              fontSize: getResponsiveHeight(15),
            }}>
              Page
            </Text>
          </TouchableOpacity>
        </View> */}

        <ScrollView style={{
          height: getResponsiveHeight(620),
          marginTop: getResponsiveHeight(28),
          marginBottom: getResponsiveHeight(13),
        }}>
          <Pressable
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {componentSearch.length === 0 ?    
              Object.keys(elementTypes).map((key, index) => {
                if (selected && selected.elementType === "table" && !tableOptions[key]) return
                const element = elementTypes[key]
                return (
                  <TouchableOpacity
                    style={{
                      height: getResponsiveHeight(197),
                      width: getResponsiveWidth(171),
                      marginTop: getResponsiveHeight(index > 1 ? 48 : 0),
                    }}
                    onPress={() => handleAddElement(element.elementType)}
                  >
                    <Text
                      style={{
                        fontFamily: 'Poppins-Medium',
                        fontSize: getResponsiveHeight(12),
                        color: '#CCCCCC',
                      }}
                    >
                      {element.elementName}
                    </Text>
                    <View
                      style={{
                        height: getResponsiveHeight(171),
                        width: getResponsiveWidth(171),
                        backgroundColor: '#363636',
                        marginTop: getResponsiveHeight(8),
                        borderRadius: 8,
                        position: 'relative',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      {returnElement(element)}
                    </View>
                  </TouchableOpacity>
                )
              })
              :
              filteredComponents.map((element, index) => {
                if (selected && selected.elementType === "table" && !tableOptions[element]) return
                return (
                  <TouchableOpacity
                    style={{
                      height: getResponsiveHeight(197),
                      width: getResponsiveWidth(171),
                      marginTop: getResponsiveHeight(index > 1 ? 48 : 0),
                    }}
                    onPress={() => handleAddElement(element.elementType)}
                  >
                    <Text
                      style={{
                        fontFamily: 'Poppins-Medium',
                        fontSize: getResponsiveHeight(12),
                        color: '#CCCCCC',
                      }}
                    >
                      {element.elementName}
                    </Text>
                    <View
                      style={{
                        height: getResponsiveHeight(171),
                        width: getResponsiveWidth(171),
                        backgroundColor: '#363636',
                        marginTop: getResponsiveHeight(8),
                        borderRadius: 8,
                        position: 'relative',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      {returnElement(element)}
                    </View>
                  </TouchableOpacity>
                )
              })
            }
          </Pressable>
        </ScrollView>
      </View>

    </SlideUp>
  )
}

export default Components