import { Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoLeave from '../../../../assets/icons/EcoLeave.svg'
import EcoSearch from '../../../../assets/icons/EcoSearch.svg'
import EcoArrowV2 from '../../../../assets/icons/EcoArrowV2.svg'
import EcoFilter from '../../../../assets/icons/EcoFilter.svg'
import EcoMore from '../../../../assets/icons/EcoMore.svg'
import EcoPlus from '../../../../assets/icons/EcoPlus.svg'
import useDocHelpers from "./useDocsHelpers"
import FilterTags from "./popups/FilterTags"
import { Image } from "react-native"
import { useUniversalState } from "../../../../../Context"
import { useGlobalState } from "../../../../Context"
import CreateDoc from "./pages/CreateDoc"
import ExpandedTag from "./pages/ExpandedTag"
import SvgButton from "../../../../../ecoUI/SvgButton"

const Docs = ({useCreateHelpers, useTemplateHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
    forms,
    userEmail,
    projectID
  } = useUniversalState()

  const {
    setShowLeaving,
    tags
  } = useGlobalState()

  const helpers = useDocHelpers(useCreateHelpers)
  const {
    displayForms,
    filterTags,
    showFilterTags, setShowFilterTags,
    docSearchValue, setDocSearchValue,
    sortState, setSortState,
    showCreateDoc, setShowCreateDoc,
    showExpandedTag, setShowExpandedTag,




    sorts,



    handleShowModal,
    handleDocSearch,
    handleSelectDoc,
    handleExpandTag,

  } = helpers
  const {
    setShowModal,
  } = useCreateHelpers

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: deviceWidth,
        height: deviceHeight,
        backgroundColor: "#1E1E1E",
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(64),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <SvgButton
          onPress={() => setShowLeaving(true)}
        >
          <EcoLeave />
        </SvgButton>
        
        <View
          style={{
            marginLeft: getResponsiveWidth(23),
            position: "relative",
            backgroundColor: '#0D0D0D',
            borderRadius: 4,
            borderColor: '#686868',
            borderWidth: 1.5,
          }}
        >
          <TextInput 
            style={{
              width: getResponsiveWidth(315),
              height: getResponsiveHeight(34),
              paddingLeft: getResponsiveWidth(40),
              color: '#F1F1F1',
            }}
            value={docSearchValue}
            onChangeText={handleDocSearch}
            placeholderTextColor="#7C7C7C"
            placeholder="Search"
            keyboardAppearance="dark"
          />
          <EcoSearch 
            style={{
              position: 'absolute',
              left: getResponsiveWidth(11),
              top: getResponsiveHeight(8),
            }}
          />
        </View>
      </View>

      <View
        style={{
          marginTop: getResponsiveHeight(32),
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <TouchableOpacity
          hitSlop={getResponsiveHeight(10)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={() => setSortState(sortState === "lastModified" ? "oldest" : "lastModified")}
        >
          <Text
            style={{
              fontFamily: 'Poppins-Medium',
              color: '#CCCCCC',
              fontSize: getResponsiveHeight(14),
            }}
          >
            {sortState === "lastModified" ? "Last Modified" : "Oldest"}
          </Text>
          <EcoArrowV2 
            style={{
              marginLeft: getResponsiveWidth(8),
              transform: sortState === 'lastModified' ? [{ rotate: '180deg' }] : [{ rotate: '0deg' }]
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          hitSlop={getResponsiveHeight(10)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={() => setShowFilterTags(true)}
        >
          <EcoFilter 
            stroke='#93DDFF'
          />
          <Text
            style={{
              fontFamily: 'Poppins-Medium',
              color: '#93DDFF',
              fontSize: getResponsiveHeight(14),
              marginLeft: getResponsiveWidth(8),
            }}
          >
            Filter
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{
          height: getResponsiveHeight(661),
          width: deviceWidth,
          marginTop: getResponsiveHeight(16),
        }}
      >
        <Pressable
          style={{
            flexWrap: 'wrap',
            flexDirection: 'row',
          }}
        >
          {
            displayForms.filter(i => 
                (((i.shared === 0 || !i.shared) && i.userEmail === userEmail)
                || i.shared > 0)
                && i.archived !== true
                && i.projectID === projectID
              ).sort(sorts[sortState]).map((form, index) => {
              return (
                <TouchableOpacity
                  onPress={() => handleSelectDoc(form.formID)}
                  key={index}
                  style={{
                    width: getResponsiveWidth(171),
                    marginLeft: getResponsiveWidth(16),
                    marginBottom: getResponsiveHeight(37),
                  }}
                >
                  {
                    form.image &&
                    <Image
                      source={{ uri: form.image }}
                      style={{
                        height: getResponsiveHeight(221),
                        width: getResponsiveWidth(171),
                      }}
                    />
                  }
                  {
                    !form.image &&
                    <View
                      style={{
                        height: getResponsiveHeight(221),
                        width: getResponsiveWidth(171),
                        backgroundColor: '#F1F1F1',
                      }}
                    />
                  }
                  <View
                    style={{
                      marginTop: getResponsiveHeight(12),
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: 'Poppins-SemiBold',
                        color: '#F1F1F1',
                        fontSize: getResponsiveHeight(12.5),
                      }}
                    >
                      {form.formName}
                    </Text>
                    <SvgButton
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,       
                      }}
                      onPress={() => handleShowModal(form.formID)}
                    >
                      <EcoMore 
                        width={getResponsiveWidth(16)}
                        height={getResponsiveHeight(13)}
                      />
                    </SvgButton>
                  </View>
                  <ScrollView
                    style={{
                      marginTop: getResponsiveHeight(12),
                      height: getResponsiveHeight(28),
                    }}
                  >
                    <Pressable
                      style={{
                        flexWrap: 'wrap',
                        flexDirection: 'row',
                      }}
                    >
                      {
                        tags.find(i => i && i.formID === form.formID).tags.map((item, index) => {
                          return (
                            <TouchableOpacity
                              onPress={() => handleExpandTag(item)}
                              key={index}
                              style={{
                                height: getResponsiveHeight(20),
                                width: getResponsiveWidth(60),
                                backgroundColor: '#42738A',
                                marginRight: getResponsiveWidth(8),
                                marginBottom: getResponsiveHeight(8),
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 10.5,
                              }}
                            >
                              <Text
                                style={{
                                  fontFamily: 'Poppins-SemiBold',
                                  color: '#F1F1F1',
                                  fontSize: getResponsiveHeight(10),
                                }}
                              >
                                {item}
                              </Text>
                            </TouchableOpacity>
                          )
                        })
                      }
                    </Pressable>
                  </ScrollView>
                </TouchableOpacity>
              )
            })
          }
        </Pressable>

      </ScrollView>
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: getResponsiveHeight(710),
          right: getResponsiveWidth(16),
          width: getResponsiveHeight(58),
          height: getResponsiveHeight(58),
          backgroundColor: '#515151',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 50,
        }}
        onPress={() => setShowCreateDoc(true)}
      >
        <EcoPlus
          width={getResponsiveWidth(21)}
          height={getResponsiveHeight(21)}
        /> 
      </TouchableOpacity>
      {
        showFilterTags && (
          <FilterTags useDocsHelpers={helpers} />
        )
      }
      {
        showCreateDoc && (
          <CreateDoc useTemplateHelpers={useTemplateHelpers} useDocsHelpers={helpers} />
        )
      }
      {
        showExpandedTag && (
          <ExpandedTag useDocsHelpers={helpers} />
        )
      }
    </View>
  )
}

export default Docs