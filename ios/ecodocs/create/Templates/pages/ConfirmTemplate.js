import { Text, TouchableOpacity, View, Image } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoStarFilled from "../../../assets/icons/EcoStarFilled.svg"
import EcoStarEmpty from "../../../assets/icons/EcoStarEmpty.svg"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import { useGlobalState } from "../../../Context"
import SvgButton from "../../../../ecoUI/SvgButton"
import EcoButton from "../../../../ecoUI/EcoButton"

const ConfirmTemplate = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState()

  const {
    handleFavoriteTemplate,
  } = useGlobalState()

  const {
    setShowConfirmTemplate,
    selectedTemplate, setSelectedTemplate,



    handleSelectTemplate,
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
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(76),
        }}
      >
        <SvgButton
          onPress={() => setShowConfirmTemplate(false)}
        >
          <EcoBackArrow 
            width={getResponsiveWidth(8)} 
            height={getResponsiveHeight(16)}
            strokewidth={getResponsiveWidth(2)} 
          />
        </SvgButton>
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: getResponsiveHeight(18),
            marginLeft: getResponsiveWidth(20),
            fontFamily: 'Poppins-SemiBold',
            maxWidth: getResponsiveWidth(284),
          }}
          numberOfLines={1}
        >
          {selectedTemplate.formName}
        </Text>
        <SvgButton
          style={{
            position: 'absolute',
            right: 0,
          }}
          onPress={() => handleFavoriteTemplate(selectedTemplate.formID, selectedTemplate.favorite)}
        >
          {
            selectedTemplate.favorite && <EcoStarFilled width={getResponsiveWidth(26)} height={getResponsiveHeight(24)} />
          }
          {
            !selectedTemplate.favorite && <EcoStarEmpty width={getResponsiveWidth(26)} height={getResponsiveHeight(24)} />
          }
        </SvgButton>
      </View>

      <Image
        source={{ uri: selectedTemplate.image }}
        style={{
          height: getResponsiveHeight(463),
          width: getResponsiveWidth(358),
          marginTop: getResponsiveHeight(72),
        }}
      />
      <View style={{
        marginTop: getResponsiveHeight(52),
        alignItems: 'center',
      }}>
        <EcoButton 
          subtext={'Use Template'}
          color={'#76B1CC'}
          onPress={() => handleSelectTemplate(selectedTemplate)}
          width={isTablet ? 348 : 358}
          fontSize={isTablet ? 15 : 16}
        />
      </View>
    </View>
  )
}

export default ConfirmTemplate