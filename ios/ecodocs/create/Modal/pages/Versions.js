import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoArrowV2 from '../../../assets/icons/EcoArrowV2.svg';
import EcoEye from '../../../assets/icons/EcoEye.svg';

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
    docVersionDates, setDocVersionDates,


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
      
      <View style={{
        marginTop: getResponsiveHeight(52),
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: getResponsiveHeight(8),
          justifyContent: 'space-between',
        }}>
          <Text style={{
            fontSize: getResponsiveHeight(15),
            color: '#cccccc',
            fontFamily: 'Poppins-Medium',
          }}>
            [DATE]
          </Text>

          <TouchableOpacity
            onPress={() => setDocVersionDates(docVersionDates === 'newest' ? 'oldest' : 'newest')}
            style={{
              alignItems: 'center',
              flexDirection: 'row',
            }}
          >
            <Text style={{
              fontSize: getResponsiveHeight(14.5),
              color: '#ededed',
              fontFamily: 'Poppins-Medium',
              marginRight: getResponsiveWidth(8),
            }}>
              {docVersionDates === 'newest' ? 'Most Recent' : 'Oldest'}
            </Text>

            {docVersionDates === 'oldest' 
            ? <EcoArrowV2 /> 
            : <EcoArrowV2 
                style={{
                  transform: [{ rotate: '180deg' }]
                }}
              />
            }
          </TouchableOpacity>
        </View>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderTopWidth: 1,
          borderTopColor: 'rgba(204,204,204,0.24)',
          paddingVertical: getResponsiveHeight(20), 
          justifyContent: 'space-between',
        }}>
          <Text style={{
            fontSize: getResponsiveHeight(14),
            ...styles.modalText,
          }}>
            [TIME]
          </Text>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity>
              <EcoEye />
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={{
                fontSize: getResponsiveHeight(14),
                color: '#93ddff',
                fontFamily: 'Poppins-SemiBold',
                marginLeft: getResponsiveWidth(20),
              }}>
                Load
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

    </View>
  )
}

export default Versions