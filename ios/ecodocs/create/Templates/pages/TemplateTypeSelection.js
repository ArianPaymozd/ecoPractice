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
    isTablet, 
    getResponsiveTabletWidth,
    getResponsiveTabletHeight,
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
        paddingHorizontal: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(16),
      }}
    >
      <View style={{
        marginTop: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(70),
      }}>
        <SvgButton onPress={() => setShowLeaving(true)}>
          <EcoLeave 
            height={isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(19)}
            width={isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(19)}
          />
        </SvgButton>
      </View>

      <View style={{
        marginTop: isTablet ? getResponsiveTabletHeight(278) : getResponsiveHeight(123),
        marginLeft: isTablet ?  getResponsiveTabletWidth(252) : getResponsiveWidth(115),
      }}>
        <EcoLogo 
          height={isTablet ? getResponsiveTabletHeight(155) : getResponsiveHeight(99)}
          width={isTablet ? getResponsiveTabletWidth(265) : getResponsiveWidth(170)}
        />
      </View>

      <View style={{
        marginTop: isTablet ? getResponsiveTabletHeight(232) : getResponsiveHeight(292),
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
            paddingVertical: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(21),
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(44) : getResponsiveWidth(26),
            width: isTablet ?  getResponsiveTabletHeight(348) : deviceWidth - getResponsiveWidth(32),
            marginBottom: isTablet ? getResponsiveTabletHeight(28) : getResponsiveHeight(20),
          }}
        >
          <EcoTemplate />
          <Text style={{
            ...styles.whiteText,
            fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(15), 
            marginLeft: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(19)
          }}>
            Templates
          </Text>
        </TouchableOpacity>

        <LinearGradient
          start={[1.25, 0]}
          end={[0, 1]}
          colors={['#88B934', '#3886C7']}
          style={{borderRadius: 5}}
        >
          <TouchableOpacity
            onPress={() => setShowBlankTemplate(true)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(21),
              paddingHorizontal: isTablet ? getResponsiveTabletWidth(44) : getResponsiveWidth(28),
              width: isTablet ? getResponsiveTabletWidth(348) : deviceWidth - getResponsiveWidth(32),
            }}
          >
            <EcoBlankTemplate 
              stroke='#f1f1f1'
            />
            <Text style={{
              ...styles.whiteText, 
              color:'#f1f1f1', 
              fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15), 
              marginLeft: isTablet ? getResponsiveTabletHeight(26) : getResponsiveHeight(20)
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