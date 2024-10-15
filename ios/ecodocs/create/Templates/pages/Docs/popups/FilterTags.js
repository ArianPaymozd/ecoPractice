import React from "react"
import EcoCheck from "../../../../../assets/icons/EcoCheck.svg"
import EcoPlusGray from "../../../../../assets/icons/EcoPlusGray.svg"
import EcoDeleteTick from "../../../../../assets/icons/EcoDeleteTick.svg"
import { Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../../../Context"
import SlideUp from "../../../../../../universalComponents/SlideUp"


const FilterTags = ({useDocsHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  const {
    filterTags, setFilterTags,
    filterTagName, setFilterTagName,
    showFilterTags, setShowFilterTags,



    handleEditFilterTags,
  } = useDocsHelpers

  return (
    <SlideUp toggler={() => 
      setShowFilterTags(false)} 
      padding={true} 
      avoid={true} 
      offset={-50}
    >
      <View
        style={{
          width: "100%",
          marginTop: getResponsiveHeight(25),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
          onPress={() => setShowFilterTags(false)}
          style={{
            marginRight: getResponsiveWidth(16),
          }}>
            <EcoCheck 
              stroke='#76B1CC'
            />
          </TouchableOpacity>
          <Text
            style={{
              color: '#F1F1F1',
              fontSize: getResponsiveHeight(16),
              fontFamily: 'Poppins-SemiBold',
            }}
          >
            Filter Tags
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => setFilterTags([])}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(15),
              fontFamily: 'Poppins-SemiBold',
              color: '#76B1CC',
            }}>
            Clear
          </Text>
        </TouchableOpacity>
      </View>
      <View 
        style={{
          marginTop: getResponsiveHeight(20),
          width: getResponsiveWidth(358),
          height: 1,
          backgroundColor: '#5A5A5A',
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          marginTop: getResponsiveHeight(20),
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(41),
          paddingHorizontal: getResponsiveWidth(15),
          backgroundColor: '#0D0D0D',
          alignItems: 'center',
          borderRadius: 4,
          borderWidth: 1,
          borderColor: '#686868',
        }}
      >
        <TextInput
          style={{
            fontFamily: 'Poppins-Regular',
            color: '#F1F1F1',
            fontSize: getResponsiveHeight(11),
            height: "100%",
            width: "100%",
            paddingRight: getResponsiveWidth(15),
          }}
          blurOnSubmit={false}
          value={filterTagName}
          onChangeText={setFilterTagName}
          onSubmitEditing={() => handleEditFilterTags("add")}
          placeholderTextColor='#7C7C7C'
          placeholder='Add tags'
        />
        <EcoPlusGray 
          style={{
            position: 'absolute',
            right: getResponsiveWidth(15),
          }}
        />
      </View>
      <ScrollView
        style={{
          marginTop: getResponsiveHeight(20),
          maxHeight: getResponsiveHeight(200),
        }}
        
      >
        <Pressable>
          {
            filterTags.map((item, index) => {
              return (
                <View
                  key={index}
                  style={{
                    flexDirection: 'row',
                    width: getResponsiveWidth(358),
                    paddingVertical: getResponsiveHeight(20),
                    alignItems: 'center',
                    borderRadius: 4,
                    borderBottomWidth: 1,
                    borderColor: 'rgba(204, 204, 204, 0.24)',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: '#F1F1F1',
                      fontSize: getResponsiveHeight(14),
                    }}
                  >
                    {item}
                  </Text>
                  <TouchableOpacity
                    style={{
                      position: 'absolute',
                      right: 0,
                    }}
                    onPress={() => handleEditFilterTags("delete", item)}
                  >
                    <EcoDeleteTick 
                      height={getResponsiveHeight(20)}
                    />
                  </TouchableOpacity>
                </View>
              )
            })
          }
        </Pressable>

        {filterTags.length === 0 ? 
          <View style={{marginBottom: getResponsiveHeight(56)}}></View>
        : <View style={{marginBottom: getResponsiveHeight(76)}}></View>}

      </ScrollView>
      {/* <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(20),
          marginBottom: getResponsiveHeight(36),
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(41),
          backgroundColor: '#76B1CC',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 29,
        }}
      >
        <Text
          style={{
            fontFamily: 'Poppins-SemiBold',
            color: '#F1F1F1',
            fontSize: getResponsiveHeight(15),
          }}
        >
          Add tags
        </Text>
      </TouchableOpacity> */}
    </SlideUp>
  )
}

export default FilterTags