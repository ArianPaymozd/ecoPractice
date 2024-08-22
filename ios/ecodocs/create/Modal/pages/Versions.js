import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoArrowV2 from '../../../assets/icons/EcoArrowV2.svg';

const Versions = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
  } = useUniversalState()

  const {
    docInfo,
  } = useGlobalState()

  const {
    setShowVersionControl,


    styles,
  } = useModalHelpers

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        // justifyContent: 'center',
        // alignItems: 'center',
        backgroundColor: '#1E1E1E',
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 30,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: getResponsiveHeight(76),
      }}>
        <TouchableOpacity onPress={() => setShowVersionControl(false)}>
          <EcoBackArrow />
        </TouchableOpacity>
        <Text
          style={{
            ...styles.headerText,
            fontSize: getResponsiveHeight(20),
            marginLeft: getResponsiveWidth(20),
          }}
        >
          Version Control
        </Text>
      </View>

      <Text style={{
        ...styles.description,
        fontSize: getResponsiveHeight(13),
        marginLeft: getResponsiveWidth(28),
        marginTop: getResponsiveHeight(8),
      }}>
        Last Updated:{' '}
        <Text style={{
          fontFamily: 'Poppins-Medium',
        }}>
          {timeConverter(docInfo.lastModified / 1000)}
        </Text>
      </Text>
      
      <View>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>

        </View>
      </View>

    </View>
  )
}

export default Versions