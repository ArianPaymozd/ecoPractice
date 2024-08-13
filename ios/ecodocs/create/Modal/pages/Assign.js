import { Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';

const Assign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  
  const {
    setShowAssignDocument,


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
        <TouchableOpacity onPress={() => setShowAssignDocument(false)}>
          <EcoBackArrow />
        </TouchableOpacity>

        <Text style={{
          ...styles.headerText,
          fontSize: getResponsiveHeight(16),
          marginLeft: getResponsiveWidth(20),
        }}>
          Assign Document/Assignment Status
        </Text>

      </View>

      <TouchableOpacity 
        style={{
          flexDirection: 'row', 
          marginLeft: getResponsiveWidth(28),
          marginTop: getResponsiveHeight(12),
          alignItems: 'center',
        }}>

        <Text style={{
          ...styles.subtext,
          marginRight: getResponsiveWidth(8),
          fontSize: getResponsiveHeight(13),
        }}>
          Edit Due Date
        </Text>
        
        <EcoEdit 
          width={getResponsiveWidth(12)} 
          height={getResponsiveHeight(12)}
          stroke='#cccccc'/>

      </TouchableOpacity>
    </View>
  )
}

export default Assign