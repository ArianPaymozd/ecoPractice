import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context";
import { LinearGradient } from 'expo-linear-gradient';

import EcoLeave from '../../../assets/icons/EcoLeave.svg'
import EcoLogo from '../../../assets/icons/EcoLogo.svg'
import EcoTemplate from '../../../assets/icons/EcoTemplate.svg'
import EcoBlankTemplate from '../../../assets/icons/EcoBlankTemplate.svg'
import EcoShare from '../../../assets/icons/EcoShare.svg'
import SvgButton from "../../../../ecoUI/SvgButton";

const TemplateTypeSelection = ({useTemplateHelpers, ContextProvider}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const {
    setShowLeaving,
  } = useGlobalState();
  
  const {
    showDocUpload, setShowDocUpload,
    showTemplateList, setShowTemplateList,
    showBlankTemplate, setShowBlankTemplate,

    
    handleSelectDocument,


    styles,
  } = useTemplateHelpers
  
  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        backgroundColor: '#1E1E1E',
      }}
    >
      <View style={{
        marginTop: getResponsiveHeight(70),
        marginLeft: getResponsiveWidth(16),
        alignSelf: 'flex-start',
      }}>
        <SvgButton onPress={() => setShowLeaving(true)}>
          <EcoLeave />
        </SvgButton>
      </View>

      <View style={{
        marginTop: getResponsiveHeight(123),
        marginLeft: getResponsiveWidth(115),
      }}>
        <EcoLogo />
      </View>

      <View style={{
        marginTop: getResponsiveHeight(186),
        alignItems: 'center',
      }}>
        {/* <TouchableOpacity
          onPress={() => setShowDocUpload(true)}
          // onPress={() => handleSelectDocument()}
          style={{
            ...styles.whiteBorder,
            paddingVertical: getResponsiveHeight(21),
            paddingHorizontal: getResponsiveWidth(28),
            width: deviceWidth - getResponsiveWidth(32),
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: getResponsiveHeight(20),
          }}
        >
          <EcoShare />
          <Text style={{
            ...styles.whiteText,
            fontSize: getResponsiveHeight(15), 
            marginLeft: getResponsiveHeight(20)
          }}>
            Parse Existing Document
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => setShowTemplateList(true)}
          style={{
            ...styles.whiteBorder,
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: getResponsiveHeight(21),
            paddingHorizontal: getResponsiveWidth(26),
            width: deviceWidth - getResponsiveWidth(32),
            marginBottom: getResponsiveHeight(20),
          }}
        >
          <EcoTemplate />
          <Text style={{
            ...styles.whiteText,
            fontSize: getResponsiveHeight(15), 
            marginLeft: getResponsiveHeight(19)
          }}>
            Templates
          </Text>
        </TouchableOpacity>

        <LinearGradient
          start={[1.25, 0]}
          end={[0, 1]}
          colors={['#88B934', '#3886C7']}
          style={{borderRadius: 9}}
        >
          <TouchableOpacity
            onPress={() => setShowBlankTemplate(true)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: getResponsiveHeight(21),
              paddingHorizontal: getResponsiveWidth(28),
              width: deviceWidth - getResponsiveWidth(32),
            }}
          >
            <EcoBlankTemplate 
              stroke='#f1f1f1'
            />
            <Text style={{
              ...styles.whiteText, 
              color:'#f1f1f1', 
              fontSize: getResponsiveHeight(15), 
              marginLeft: getResponsiveHeight(20)
            }}>
              Blank Template
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  )
}

export default TemplateTypeSelection