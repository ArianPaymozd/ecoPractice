import { Pressable, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../../../Context"
import { LinearGradient } from "expo-linear-gradient"
import EcoTemplate from '../../../../../assets/icons/EcoTemplate.svg'
import EcoBlankTemplate from '../../../../../assets/icons/EcoBlankTemplate.svg'
import EcoShare from '../../../../../assets/icons/EcoShare.svg'

const CreateDoc = ({useTemplateHelpers, useDocsHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowCreateDoc,
  } = useDocsHelpers

  const {
    setShowDocUpload,
    setShowTemplateList,
    setShowBlankTemplate,
  } = useTemplateHelpers

  return (
    <Pressable
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: 'rgba(0,0,0,0.83)',
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 20
      }}
      onPress={() => setShowCreateDoc(false)}
    >
      {/* <TouchableOpacity
        style={{
          position: 'absolute',
          top: getResponsiveHeight(645),
          right: getResponsiveWidth(16),
          width: getResponsiveWidth(244),
          height: getResponsiveHeight(36),
          borderRadius: 6,
          backgroundColor: '#3F3F3F',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={() => setShowDocUpload(true)}
      >
        <EcoShare
          height={getResponsiveHeight(17)}
        />
        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            color: '#FFFFFF',
            fontSize: getResponsiveHeight(13),
            marginLeft: getResponsiveWidth(18),
          }}
        >
          Upload Existing Document
        </Text>
      </TouchableOpacity> */}
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: getResponsiveHeight(697),
          right: getResponsiveWidth(16),
          width: getResponsiveWidth(143),
          height: getResponsiveHeight(36),
          borderRadius: 6,
          backgroundColor: '#3F3F3F',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={() => setShowTemplateList(true)}
      >
        <EcoTemplate
          height={getResponsiveHeight(18)}
        />
        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            color: '#FFFFFF',
            fontSize: getResponsiveHeight(13),
            marginLeft: getResponsiveWidth(16),
          }}
        >
          Templates
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: getResponsiveHeight(749),
          right: getResponsiveWidth(16),
          width: getResponsiveWidth(183),
          height: getResponsiveHeight(47),
          borderRadius: 6,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={() => setShowBlankTemplate(true)}
      >
        <LinearGradient
          colors={['#3886C7', '#88B934']}
          start={[0, 0]}
          end={[1, 1]}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 6,
          }}
        />
        <EcoBlankTemplate 
          height={getResponsiveHeight(20)}
          stroke='#f1f1f1'
        />
        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            color: '#FFFFFF',
            fontSize: getResponsiveHeight(14),
            marginLeft: getResponsiveWidth(16),
          }}
        >
          Blank Template
        </Text>
      </TouchableOpacity>

    </Pressable>
  )
}

export default CreateDoc