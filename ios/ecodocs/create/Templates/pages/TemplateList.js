import { Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoSearch from "../../../assets/icons/EcoSearch.svg"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import { useUniversalState } from "../../../../Context"
import FavoriteTemplateList from "../lists/FavoriteTemplateList"
import OrgTemplateList from "../lists/OrgTemplateList"
import GlobalTemplateList from "../lists/GlobalTemplateList"
import SvgButton from "../../../../ecoUI/SvgButton"
import { replaceDocID, replaceDocUserState } from "../../../../slices/globalDataSlice"
import { replaceAppState } from "../../../../slices/globalValuesSlice"
import { useDispatch } from "react-redux"

const TemplateList = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    docsCreateType,
  } = useUniversalState()

  const {
    setShowTemplateList,
    orgTemplates,
    templateListState, setTemplateListState,
    templateSearchValue, setTemplateSearchValue,


    handleDocSearch
  } = useTemplateHelpers

  const dispatch = useDispatch()
  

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
        <SvgButton
          onPress={() => {
            if (docsCreateType) {
              dispatch(replaceDocID("")); 
              dispatch(replaceDocUserState("")); 
              dispatch(replaceAppState(0));
              return
            }
            setShowTemplateList(false)
          }}
        >
          <EcoBackArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </SvgButton>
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
          value={templateSearchValue}
          onChangeText={handleDocSearch}
          placeholder='Search'
          placeholderTextColor='#7C7C7C'
          keyboardAppearance="dark"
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
      <View
        style={{
          marginTop: getResponsiveHeight(36),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TouchableOpacity
          hitSlop={getResponsiveHeight(10)} 
          style={{
            // paddingHorizontal: getResponsiveWidth(10),
            // paddingBottom: getResponsiveHeight(4),
            // borderBottomWidth: templateListState === "favorites" ? 2 : 0,
            // borderBottomColor: '#F1F1F1',
            marginLeft: getResponsiveWidth(13),
          }}
          onPress={() => setTemplateListState("favorites")}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(15),
              fontFamily: templateListState === "favorites" ? 'Poppins-SemiBold' : 'Poppins-Medium',
              color: templateListState === "favorites" ? '#F1F1F1' : '#CCCCCC',
              opacity: templateListState === "favorites" ? 1 : 0.5,
            }}
          >
            Favorites
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          hitSlop={getResponsiveHeight(10)} 
          onPress={() => setTemplateListState("org")}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(15),
              fontFamily: templateListState === "org" ? 'Poppins-SemiBold' : 'Poppins-Medium',
              color: templateListState === "org" ? '#F1F1F1' : '#CCCCCC',
              opacity: templateListState === "org" ? 1 : 0.5,
            }}
          >
            Organization
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          hitSlop={getResponsiveHeight(10)} 
          style={{
            marginRight: getResponsiveWidth(32),
          }}
          onPress={() => setTemplateListState("global")}
        >
          <Text
            style={{
              fontSize: getResponsiveHeight(15),
              fontFamily: templateListState === "global" ? 'Poppins-SemiBold' : 'Poppins-Medium',
              color: templateListState === "global" ? '#F1F1F1' : '#CCCCCC',
              opacity: templateListState === "global" ? 1 : 0.5,
            }}
          >
            Global
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        style={{
          marginTop: getResponsiveHeight(40)
        }}
      >
        <Pressable>
          {templateListState === "favorites" && 
            <FavoriteTemplateList useTemplateHelpers={useTemplateHelpers} />
          }
          {templateListState === "org" && 
            <OrgTemplateList useTemplateHelpers={useTemplateHelpers} />
          }
          {templateListState === "global" && 
            <GlobalTemplateList useTemplateHelpers={useTemplateHelpers} />
          }
        </Pressable>
      </ScrollView>
    </View>
  )
}

export default TemplateList