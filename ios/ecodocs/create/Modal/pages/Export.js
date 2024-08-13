import { Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { LinearGradient } from 'expo-linear-gradient';

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';

const Export = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowExport,
    exportSelection, setExportSelection,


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
        <TouchableOpacity
          onPress={() => setShowExport(false)}
        >
          <EcoBackArrow />
        </TouchableOpacity>

        <Text
          style={{
            ...styles.headerText,
            fontSize: getResponsiveHeight(20),
            marginLeft: getResponsiveWidth(20),
          }}
        >
          Export
        </Text>
      </View>

      <Text style={{
        ...styles.description,
        fontSize: getResponsiveHeight(13),
        marginLeft: getResponsiveWidth(28),
        marginTop: getResponsiveHeight(4),
      }}>
        Select a teammate{`’`}s response to export.
      </Text>

      

      <View 
        style={{
          flex: 1, 
          justifyContent: 'flex-end'
      }}>
        <LinearGradient
          start={[0, 0]}
          end={[0, 1]}
          colors={['transparent', '#222222']}
          style={{
            paddingTop: getResponsiveHeight(20),
            paddingBottom: getResponsiveHeight(44),
          }}
        >
          <TouchableOpacity 
            disabled = {exportSelection <= 0}
            style={{
              ...styles.fillButton,
              backgroundColor: exportSelection <= 0 ? '#3f3f3f' : '#76B1CC',
              width: getResponsiveWidth(deviceWidth - 32),
              paddingVertical: getResponsiveHeight(13),
            }}>
            <Text style={{
              ...styles.headerText, 
              color: exportSelection <= 0 ? '#727272' : '#f1f1f1',
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-Bold',
            }}>
              Export
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>

    </View>
  )
}

export default Export