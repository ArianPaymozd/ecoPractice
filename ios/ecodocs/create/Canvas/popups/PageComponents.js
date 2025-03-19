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
import Drawer from "../../../../ecoUI/Drawer"
import Search from "../../../../ecoUI/Search"
import { useState } from "react"


const PageComponents = ({useCanvasHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet, 
    getResponsiveTabletWidth,
    getResponsiveTabletHeight,
  } = useUniversalState()

  const {
    setShowComponentsSlideup,
    setShowPageSlideup,
    editingTable,
    selected,
    componentSearch, setComponentSearch,
    filteredComponents, setFilteredComponents,
    setShowSetTable,
    showPageComponents, setShowPageComponents,


    tableOptions,



    pageElementTypes,



    styles,
    handleAddPageElement,
    handleComponentSearch,

  } = useCanvasHelpers

  const [type, setType] = useState('')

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
              fontSize: isTablet ? getResponsiveTabletHeight(21) : getResponsiveHeight(19.5),
              fontFamily: 'Arial',
              color: 'white',
            }}
          >
            Text
          </Text>
        </View>
      )
    }
    if (element.elementType === "pageNumber") {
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
              fontSize: isTablet ? getResponsiveTabletHeight(21) : getResponsiveHeight(19.5),
              fontFamily: 'Arial',
              color: 'white',
            }}
          >
            Page 1
          </Text>
        </View>
      )
    }
    
    if (element.elementType === "verticalLine") {
      return (
          <View
            style={{
              width: 2,
              height: isTablet ? getResponsiveTabletHeight(108) : getResponsiveHeight(139),
              backgroundColor: 'rgba(200,200,200,0.8)',
            }}
          />
      )
    }
    if (element.elementType === "horizontalLine") {
      return (
          <View
            style={{
              width: isTablet ? getResponsiveTabletWidth(120) : getResponsiveWidth(139),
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
            width: isTablet ? getResponsiveTabletWidth(120) : getResponsiveWidth(139),
            height: getResponsiveHeight(68),
            borderWidth: isTablet ? 0.6 : 1,
            borderColor: '#c6c6c6',
            borderRadius: isTablet ? 2 : 3, 
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <EcoEmptyPic 
            height={isTablet ? getResponsiveTabletHeight(22) : getResponsiveHeight(20)}
            fill={'#cccccc'}
          />
        </View>
      )
    }
    if (element.elementType === "date") {
      return (
        <View
          style={{
            width: isTablet ? getResponsiveTabletWidth(132) : getResponsiveWidth(139),
            height: isTablet ? getResponsiveTabletHeight(30) : getResponsiveHeight(25),
            borderBottomWidth: 1.25,
            borderColor: 'rgba(200,200,200,0.8)',
          }}
        >
          <Text
            style={{
              fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(12),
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
    
  }

  return (
  <>
    {isTablet ?
      <Drawer
        hasTitle={false}
        toggler={() => setShowComponentsSlideup(false)}
      >
        <View style={{
          marginTop: getResponsiveTabletHeight(24),
          paddingHorizontal: getResponsiveTabletWidth(24),
        }}>
          <Search 
            placeholder={'Search components'}
            width={348}
            value={componentSearch}
            onChangeText={handleComponentSearch}
            v1={false}
            clearHandler={() => setComponentSearch('')}
          />
        </View>

        <ScrollView style={{
          height: getResponsiveTabletHeight(840),
          marginTop: getResponsiveTabletHeight(40),
          paddingHorizontal: getResponsiveTabletWidth(24),
        }}>
          <Pressable
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {componentSearch.length === 0 ?    
              Object.keys(pageElementTypes).map((key, index) => {
                if (selected && selected.elementType === "table" && !tableOptions[key]) return
                const element = pageElementTypes[key]
                return (
                  <TouchableOpacity
                    style={{
                      height: getResponsiveTabletHeight(171),
                      width: getResponsiveTabletWidth(162),
                      marginTop: getResponsiveTabletHeight(index > 1 ? 24 : 0),
                    }}
                    onPress={() => {element.elementType === "table" ? setShowSetTable(true) : handleAddElement(element.elementType)}}
                  >
                    <Text
                      style={{
                        fontFamily: 'Poppins-Medium',
                        fontSize: getResponsiveTabletHeight(12.5),
                        color: '#CCCCCC',
                      }}
                    >
                      {element.elementName}
                    </Text>
                    <View
                      style={{
                        height: getResponsiveTabletHeight(140),
                        width: getResponsiveTabletWidth(162),
                        backgroundColor: '#121212',
                        marginTop: getResponsiveTabletHeight(8),
                        borderRadius: 6,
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
                      height: getResponsiveTabletHeight(171),
                      width: getResponsiveTabletWidth(162),
                      marginTop: getResponsiveTabletHeight(index > 1 ? 24 : 0),
                    }}
                    onPress={() => handleAddElement(element.elementType)}
                  >
                    <Text
                      style={{
                        fontFamily: 'Poppins-Medium',
                        fontSize: getResponsiveTabletHeight(12.5),
                        color: '#CCCCCC',
                      }}
                    >
                      {element.elementName}
                    </Text>
                    <View
                      style={{
                        height: getResponsiveTabletHeight(140),
                        width: getResponsiveTabletWidth(162),
                        backgroundColor: '#121212',
                        marginTop: getResponsiveTabletHeight(8),
                        borderRadius: 4,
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
      </Drawer>
    :
      <SlideUp 
        toggler={() => setShowPageComponents(false)} 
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
              onPress={() => setShowPageComponents(false)}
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
              keyboardAppearance='dark'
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
          <View
            style={{
              marginTop: getResponsiveHeight(16),
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            <TouchableOpacity
              onPress={() => setType('header')}
              style={{
                marginRight: getResponsiveWidth(50),
              }}
            >
              <Text 
                style={{
                  fontFamily: type === "header" ? "Poppins-SemiBold" : 'Poppins-Medium',
                  fontSize: getResponsiveHeight(14),
                  color: type === "header" ? "#F1F1F1" : '#CCCCCC',
                }}
              >
                Header
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setType('footer')}
            >
              <Text 
                style={{
                  fontFamily: type === "footer" ? "Poppins-SemiBold" : 'Poppins-Medium',
                  fontSize: getResponsiveHeight(14),
                  color: type === "footer" ? "#F1F1F1" : '#CCCCCC',
                }}
              >
                Footer
              </Text>
            </TouchableOpacity>

          </View>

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
                Object.keys(pageElementTypes).map((key, index) => {
                  if (selected && selected.elementType === "table" && !tableOptions[key]) return
                  const element = pageElementTypes[key]
                  return (
                    <TouchableOpacity
                      style={{
                        height: getResponsiveHeight(197),
                        width: getResponsiveWidth(171),
                        marginTop: getResponsiveHeight(index > 1 ? 48 : 0),
                      }}
                      onPress={() => handleAddPageElement(element.elementType, type)}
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
    }
  </>
  )
}

export default PageComponents