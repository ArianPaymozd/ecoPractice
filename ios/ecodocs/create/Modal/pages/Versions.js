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
    modalDoc,
    setShowLoadVersion,



    handleLoadVersion,


    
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
            fontSize: getResponsiveHeight(18),
            marginLeft: getResponsiveWidth(16),
          }}
        >
          Version Control
        </Text>
      </View>

      <Text style={{
        ...styles.description,
        fontSize: getResponsiveHeight(13),
        marginLeft: getResponsiveWidth(27),
        marginTop: getResponsiveHeight(8),
        color: '#cccccc',
        marginBottom: getResponsiveHeight(52),
      }}>
        Last Updated:{' '}
        <Text style={{
          fontFamily: 'Poppins-Medium',
          color: '#f1f1f1',
        }}>
          {timeConverter(modalDoc.lastModified).date}
        </Text>
      </Text>
      <ScrollView
        style={{
          height: getResponsiveHeight(660),
        }}
      >
        <Pressable>
        {
          Object.keys(modalVersions).sort((a, b) => {
            const aInt = parseInt(a.split('/').join(''));
            const bInt = parseInt(b.split('/').join(''));
        
            return docVersionDates === 'newest' ? bInt - aInt : aInt - bInt;
            // parseInt(b.split('/').join('')) - parseInt(a.split('/').join(''))
          }).map((date, index) => {
            return (
              <View style={{
                marginBottom: getResponsiveHeight(56),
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
                  modalVersions[date].sort((a, b) => {
                    return docVersionDates === 'newest' ? 
                      //parseInt(timeConverter(b.createdOn).time.split(':').join('')) - parseInt(timeConverter(a.createdOn).time.split(':').join(''))
                      b.createdOn - a.createdOn
                      :
                      a.createdOn - b.createdOn
                      //parseInt(timeConverter(a.createdOn).time.split(':').join('')) - parseInt(timeConverter(b.createdOn).time.split(':').join(''))             
                    }).map((version, index) => {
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
                          <TouchableOpacity                 
                            onPress={() => {
                              setPreviewVersion(version)
                              setShowPreviewVersion(true)
                            }}>
                            <EcoEye />
                          </TouchableOpacity>
      
                          <TouchableOpacity
                            onPress={() => {
                              setPreviewVersion(version)
                              setShowLoadVersion(true)
                            }}
                          >
                            <Text style={{
                              fontSize: getResponsiveHeight(14),
                              color: '#93ddff',
                              fontFamily: 'Poppins-SemiBold',
                              marginLeft: getResponsiveWidth(16),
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