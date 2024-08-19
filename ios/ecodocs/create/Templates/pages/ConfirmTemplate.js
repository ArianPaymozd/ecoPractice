import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoStarFilled from "../../../assets/icons/EcoStarFilled.svg"
import EcoStarEmpty from "../../../assets/icons/EcoStarEmpty.svg"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import { useGlobalState } from "../../../Context"

const ConfirmTemplate = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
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
        backgroundColor: '#1E1E1E',
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: getResponsiveHeight(69),
        }}
      >
        <TouchableOpacity
          onPress={() => setShowConfirmTemplate(false)}
        >
          <EcoBackArrow width={getResponsiveWidth(12)} height={getResponsiveHeight(18)}/>
        </TouchableOpacity>
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: getResponsiveWidth(20),
            marginLeft: getResponsiveWidth(20),
            fontFamily: 'Poppins-Semibold',
          }}
        >
          {selectedTemplate.formName}
        </Text>
        <TouchableOpacity
          style={{
            position: 'absolute',
            right: 0,
            top: 0
          }}
          onPress={() => handleFavoriteTemplate(selectedTemplate.formID, selectedTemplate.favorite)}
        >
          {
            selectedTemplate.favorite && <EcoStarFilled width={getResponsiveWidth(26)} height={getResponsiveHeight(24)} />
          }
          {
            !selectedTemplate.favorite && <EcoStarEmpty width={getResponsiveWidth(26)} height={getResponsiveHeight(24)} />
          }
        </TouchableOpacity>
      </View>
      <View 
        style={{
          marginTop: getResponsiveHeight(84),
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(463),
          backgroundColor: '#F1F1F1',
        }}
      />
      <TouchableOpacity
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(52),
          backgroundColor: '#76B1CC',
          borderRadius: 29,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: getResponsiveHeight(44),
        }}
        onPress={() => handleSelectTemplate(selectedTemplate)}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: getResponsiveWidth(16),
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          Use Template
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default ConfirmTemplate