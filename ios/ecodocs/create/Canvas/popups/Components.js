import { TextInput, TouchableOpacity, View, Text, ScrollView } from "react-native"
import SlideUp from "../../../../universalComponents/SlideUp"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import EcoSearch from "../../../assets/icons/EcoSearch.svg"
import { useUniversalState } from "../../../../Context"
import { fonts } from "@rneui/base"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"


const Components = ({useCanvasHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowComponentsSlideup,
  } = useCanvasHelpers

  return (
    <SlideUp toggler={() => setShowComponentsSlideup(false)} zIndex={25}>
      <View
        style={{
          position: 'relative',
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(24),
        }}
      >
        <TouchableOpacity
        >
          <EcoBackArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <TextInput 
          style={{
            width: getResponsiveWidth(358),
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
          placeholder='Search'
          placeholderTextColor='#7C7C7C'
        />
        <View
          style={{
            position: 'relative',
            alignItems: 'center',
            flexDirection: 'row',
            marginTop: getResponsiveHeight(24),
          }}
        >
          <TouchableOpacity
            onPress={() => setShowComponentsSlideup(false)}
          >
            <EcoBackArrow 
              height={getResponsiveHeight(16)} 
              width={getResponsiveWidth(12)} 
              style={{marginRight: getResponsiveWidth(4)}} 
            />
          </TouchableOpacity>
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
            placeholder='Search'
            placeholderTextColor='#7C7C7C'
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

        <View style={{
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
            onPress={() => {setShowPageSlideup(true); setShowComponentsSlideup(false)}}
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
        </View>

        <ScrollView style={{
          height: getResponsiveHeight(633),
          marginTop: getResponsiveHeight(28),
        }}>
          <Text style={{
            ...styles.grayText,
            fontSize: getResponsiveHeight(12),
            marginBottom: getResponsiveHeight(8),
          }}>
            COMPONENT CATEGORY
          </Text>
        </ScrollView>
      </View>

    </SlideUp>
  )
}

export default Components