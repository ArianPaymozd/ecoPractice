import { Text, TouchableOpacity, View, Pressable } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoButton from "../../../../ecoUI/EcoButton";

const DocUpload = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState()

  const {
    setShowDocUpload,
    handleSelectDocument,


    styles,
  } = useTemplateHelpers
  

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: '#1E1E1E',
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <View style={{
        alignItems: 'center', 
        flexDirection: 'row', 
        marginTop: getResponsiveHeight(76),
      }}>
        <Pressable onPress={() => setShowDocUpload(false)}>
          <EcoBackArrow />
        </Pressable>
        <Text style={{
          ...styles.headerText,
          fontSize: getResponsiveHeight(18), 
          marginLeft: getResponsiveWidth(20)
        }}>
          Document Parse
        </Text>
      </View>

      <Text style={{
        fontSize: getResponsiveHeight(14), 
        ...styles.whiteText,
        color: '#f1f1f1',
        marginTop: getResponsiveHeight(56),
        marginBottom: getResponsiveHeight(16),
      }}>
        Does this look okay?
      </Text>

      <View style={{
        width: 359,
        height: 463,
        backgroundColor: 'white',
      }}></View>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: getResponsiveHeight(44),
      }}>
        <EcoButton 
          subtext={'Redo'}
          borderColor='#707070'
          border={true}
          onPress={() => handleSelectDocument()}
          width={isTablet ? 255 : 171}
        />
        <EcoButton 
          subtext={'Upload'}
          color={'#76B1CC'}
          onPress={() => {}}
          width={isTablet ? 255 : 171}
        />
      </View>
    </View>
  )
}

export default DocUpload