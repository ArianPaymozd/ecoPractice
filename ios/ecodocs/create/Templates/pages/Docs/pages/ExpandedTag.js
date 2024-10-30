import { Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import EcoLeave from '../../../../../assets/icons/EcoLeave.svg'
import EcoArrow from '../../../../../assets/icons/EcoArrow.svg'
import EcoSearch from '../../../../../assets/icons/EcoSearch.svg'
import EcoArrowV2 from '../../../../../assets/icons/EcoArrowV2.svg'
import EcoFilter from '../../../../../assets/icons/EcoFilter.svg'
import EcoMore from '../../../../../assets/icons/EcoMore.svg'
import EcoPlus from '../../../../../assets/icons/EcoPlus.svg'
import { Image } from "react-native"
import { useUniversalState } from "../../../../../../Context"
import { useGlobalState } from "../../../../../Context"

const ExpandedTag = ({useDocsHelpers}) => {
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

  const {
    displayForms,
    filterTags,
    showFilterTags, setShowFilterTags,
    docSearchValue, setDocSearchValue,
    sortState, setSortState,
    showCreateDoc, setShowCreateDoc,
    tagForms, setTagForms, 
    expandedTag, setExpandedTag,
    setShowExpandedTag,



    sorts,



    handleShowModal,
    handleDocSearch,
    handleSelectDoc,

  } = useDocsHelpers

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: deviceWidth,
        height: deviceHeight,
        backgroundColor: "#1E1E1E",
        zIndex: 5,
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
        <TouchableOpacity
          onPress={() => setShowExpandedTag(false)}
        >
          <EcoArrow 
            height={getResponsiveHeight(17)}
            width={getResponsiveWidth(10)}
          />
        </TouchableOpacity>
        
        <View
          style={{
            marginLeft: getResponsiveWidth(20),
          }}
        >
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              color: '#F1F1F1',
              fontSize: getResponsiveHeight(20),
            }}
          >
            {expandedTag}
          </Text>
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
            tagForms.filter(i => 
                (((i.shared === 0 || !i.shared) && i.userEmail === userEmail)
                || i.shared === 3)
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
                    <TouchableOpacity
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
                    </TouchableOpacity>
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
                        tags.find(i => i.formID === form.formID).tags.map((item, index) => {
                          return (
                            <View
                              key={index}
                              style={{
                                height: getResponsiveHeight(20),
                                width: getResponsiveWidth(60),
                                backgroundColor: item === expandedTag ? '#42738A' : '#575757',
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
                            </View>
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
    </View>
  )
}

export default ExpandedTag