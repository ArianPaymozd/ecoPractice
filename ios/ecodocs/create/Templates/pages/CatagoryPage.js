import { Image, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoSearch from "../../../assets/icons/EcoSearch.svg"
import EcoStarFilled from "../../../assets/icons/EcoStarFilled.svg"
import EcoStarEmpty from "../../../assets/icons/EcoStarEmpty.svg"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import { useUniversalState } from "../../../../Context"
import FavoriteTemplateList from "../lists/FavoriteTemplateList"
import OrgTemplateList from "../lists/OrgTemplateList"
import GlobalTemplateList from "../lists/GlobalTemplateList"
import { useGlobalState } from "../../../Context"

const CatagoryPage = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    
  } = useUniversalState()


  const {
    setShowTemplateList,
    orgTemplates,
    templateListState, setTemplateListState,
    templateSearchValue, setTemplateSearchValue,
    showCatagoryPage, setShowCatagoryPage,
    globalTemplates,
    selectedCatagory, setSelectedCatagory,
    


    handleDocSearch
  } = useTemplateHelpers
  

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: '#171717',
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 30
      }}
    >
      <View
        style={{
          position: 'relative',
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(64),
        }}
      >
        <TouchableOpacity
          onPress={() => {setShowCatagoryPage(false)}}
        >
          <EcoBackArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <TextInput 
          style={{
            width: getResponsiveWidth(334),
            height: getResponsiveHeight(40),
            marginLeft: getResponsiveWidth(16),
            paddingLeft: getResponsiveWidth(38),
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-Regular',
            backgroundColor: '#0D0D0D',
            color: '#F1F1F1',
            borderColor: '#686868',
            borderWidth: 1,
            borderRadius: 4,
          }}
          keyboardAppearance="dark"
          value={templateSearchValue}
          onChangeText={handleDocSearch}
          placeholder='Search'
          placeholderTextColor='#7C7C7C'
        />
        <View
          style={{
            position: 'absolute',
            top: getResponsiveHeight(11),
            left: getResponsiveWidth(40),
          }}
        >
          <EcoSearch height={getResponsiveHeight(18)} width={getResponsiveWidth(18)} />
        </View>
      </View>
      <ScrollView
        style={{
          marginTop: getResponsiveHeight(40)
        }}
      >
        <Pressable
          style={{
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <>
            <TouchableOpacity
              onPress={() => handleSelectCatagory(tag)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: "100%",
                marginBottom: getResponsiveHeight(8),
              }}
            >
              <Text
                style={{
                  color: '#F1F1F1',
                  fontSize: getResponsiveWidth(14),
                  fontFamily: 'Poppins-Medium',
                }}
              >
                {selectedCatagory}
              </Text>
            </TouchableOpacity>
            {globalTemplates[selectedCatagory].map((doc, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={{
                    height: getResponsiveHeight(247),
                    width: getResponsiveWidth(171),
                    marginBottom: getResponsiveHeight(32),
                  }}
                  onPress={() => {
                    setSelectedTemplate(doc)
                    setShowConfirmTemplate(true)
                  }}
                >
                  {
                    doc.image &&
                    <Image
                      source={{ uri: doc.image }}
                      style={{
                        height: getResponsiveHeight(221),
                        width: getResponsiveWidth(171),
                      }}
                    />
                  }
                  {
                    !doc.image &&
                    <View
                      style={{
                        height: getResponsiveHeight(221),
                        width: getResponsiveWidth(171),
                        backgroundColor: '#F1F1F1',
                      }}
                    />
                  }
                  <Text
                    style={{
                      color: '#EDEDED',
                      fontSize: getResponsiveWidth(12),
                      marginTop: getResponsiveHeight(8),
                      fontFamily: 'Poppins-Medium',
                    }}
                  >
                    {doc.formName}
                  </Text>
                  <TouchableOpacity
                    style={{
                      position: "absolute",
                      top: getResponsiveHeight(10),
                      left: getResponsiveWidth(10),
                    }}
                    onPress={() => handleFavoriteTemplate(doc.formID, doc.favorite)}
                  >
                    {doc.favorite &&
                      <EcoStarFilled height={getResponsiveHeight(23)} width={getResponsiveWidth(24)} />
                    }
                    {!doc.favorite && 
                      <EcoStarEmpty height={getResponsiveHeight(23)} width={getResponsiveWidth(24)} />
                    }
                  </TouchableOpacity>
                </TouchableOpacity>
              )
            })}
          </>
        </Pressable>
      </ScrollView>
    </View>
  )
}

export default CatagoryPage