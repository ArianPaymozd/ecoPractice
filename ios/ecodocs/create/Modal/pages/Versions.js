import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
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
    modalVersions, setModalVersions,
    previewVersion, setPreviewVersion,
    showPreviewVersion, setShowPreviewVersion,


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
          {timeConverter(docInfo.lastModified / 1000).date}
        </Text>
      </Text>
      <ScrollView
        style={{
          height: getResponsiveHeight(661),
        }}
      >
        <Pressable>

        
        {
          Object.keys(modalVersions).sort((a, b) => 
            parseInt(b.split('/').join('')) - parseInt(a.split('/').join(''))
          ).map((date, index) => {
            return (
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
                    {date}
                  </Text>
                  {
                    index === 0 && (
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
                    )
                  }
                </View>
                {
                  modalVersions[date].sort((a, b) => 
                    parseInt(timeConverter(b.createdOn).time.split(':').join('')) - parseInt(timeConverter(a.createdOn).time.split(':').join(''))
                  ).map((version, index) => {
                    return (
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
                          {timeConverter(version.createdOn).time}
                        </Text>
      
                        <View style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                          <TouchableOpacity>
                            <EcoEye />
                          </TouchableOpacity>
      
                          <TouchableOpacity
                            onPress={() => {
                              setPreviewVersion(version)
                              setShowPreviewVersion(true)
                            }}
                          >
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
                    )
                  })
                }
              </View>
            )
          })
        }
        </Pressable>
      </ScrollView>

    </View>
  )
}

export default Versions