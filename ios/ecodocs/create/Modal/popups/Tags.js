import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native"
import { useUniversalState } from "../../../../Context"
// import { ScrollView } from 'react-native-gesture-handler';
import SlideUp from "../../../../universalComponents/SlideUp"

import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import EcoTagsPlus from '../../../assets/icons/EcoTagsPlus.svg';
import EcoClearAll from '../../../../assets/EcoClearAll.svg';
import EcoDeleteTick from '../../../assets/icons/EcoDeleteTick.svg';
import SvgButton from "../../../../ecoUI/SvgButton";

const Tags = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowTags,
    setShowClearTagsPopup,
    newTagName, setNewTagName,
    tagList,


    handleRemoveTag,
    handleAddTag,
    scrollViewRef,
    addTagAndScroll,


    styles,
  } = useModalHelpers

  return (
    <SlideUp 
      zIndex={35} 
      avoid={true} 
      offset={-50}
      toggler={() => setShowTags(false)}
    >
      <View
        style={{
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <View 
          style={{
            flexDirection: 'row', 
            alignItems: 'center',
            marginTop: getResponsiveHeight(24),
            justifyContent: 'space-between',
        }}>
          <View 
            style={{
              flexDirection: 'row', 
              alignItems: 'center',
          }}>
            <SvgButton
              onPress={() => setShowTags(false)}
            >
              <EcoCheck 
                stroke='#76b1cc'
              />
            </SvgButton>

            <Text
              style={{
                fontSize: getResponsiveWidth(16),
                marginLeft: getResponsiveWidth(16),
                ...styles.headerText,
              }}
            >
              Add/Edit Tags
            </Text>
          </View>

          <TouchableOpacity
            hitSlop={getResponsiveHeight(10)}
            onPress={() => {Keyboard.dismiss(); setShowClearTagsPopup(true);}}>
            <Text
              style={{
                fontSize: getResponsiveWidth(16),
                ...styles.headerText,
                color: '#93DDFF',
            }}>
              Clear
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{
          marginTop: getResponsiveHeight(20),
          marginBottom: getResponsiveHeight(20),
          ...styles.line,
          borderBottomWidth: 1
        }}></View>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          ...styles.filterBox,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(12),
          justifyContent: 'space-between',
          marginBottom: getResponsiveHeight(24),
        }}>
          <TextInput 
            placeholder='Add tags'
            placeholderTextColor='#7c7c7c'
            value={newTagName}
            onChangeText={setNewTagName}
            onSubmitEditing={() => addTagAndScroll(handleAddTag, newTagName)}
            blurOnSubmit={false}
            keyboardAppearance="dark"
            style={{
              fontFamily: 'Lato-Regular',
              fontSize: getResponsiveWidth(14),
              color: '#f1f1f1',
              maxWidth: getResponsiveWidth(299)
          }} />

          {newTagName.length > 0 ? 
            <SvgButton
              hitSlop={getResponsiveHeight(10)}
              onPress={() => setNewTagName('')}
            >
              <EcoClearAll />
            </SvgButton> : <EcoTagsPlus />}

        </View>

        {tagList.length >= 5 ?
          <ScrollView
            ref={scrollViewRef}
            style={{
              height: (getResponsiveHeight(61) * 5) - getResponsiveHeight(22),
            }}>
              <Pressable>
                {
                  tagList.map((item, idx) => {
                    return (
                      <View 
                        key={idx}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingVertical: getResponsiveHeight(20),
                          borderBottomColor: 'rgba(204,204,204,0.25)',
                          borderBottomWidth: 1,
                        }}>

                        <Text 
                          style={{
                            ...styles.headerText,
                            fontSize: getResponsiveWidth(14),
                            maxWidth: getResponsiveWidth(322),
                          }}
                          numberOfLines={1}
                        >
                          {item}
                        </Text>

                        <SvgButton onPress={() => handleRemoveTag(item)}>
                          <EcoDeleteTick />
                        </SvgButton>

                      </View>
                    )
                  })
                }
                </Pressable>
          </ScrollView>
          :
          <View style={{
            height: getResponsiveHeight(61) * tagList.length,
          }}>
            {
              tagList.map((item, idx) => {
                return (
                  <View 
                    key={idx}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(20),
                      borderBottomColor: 'rgba(204,204,204,0.25)',
                      borderBottomWidth: 1,
                    }}>

                    <Text 
                      style={{
                        ...styles.headerText,
                        fontSize: getResponsiveWidth(14),
                        maxWidth: getResponsiveWidth(322),
                      }}
                      numberOfLines={1}
                    >
                      {item}
                    </Text>

                    <SvgButton onPress={() => handleRemoveTag(item)}>
                      <EcoDeleteTick />
                    </SvgButton>

                  </View>
                )
              })
            }
          </View>
        }
        

        {tagList.length === 0 ? 
          <View style={{marginBottom: getResponsiveHeight(56)}}></View>
        : <View style={{marginBottom: getResponsiveHeight(76)}}></View>}

      </View>
      
    </SlideUp>

  )
}

export default Tags