import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoArrowV2 from '../../../assets/icons/EcoArrowV2.svg';
import EcoEye from '../../../assets/icons/EcoEye.svg';
import SvgButton from "../../../../ecoUI/SvgButton";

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
        backgroundColor: '#171717',
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 30,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: getResponsiveHeight(76),
      }}>
        <SvgButton onPress={() => setShowVersionControl(false)}>
          <EcoBackArrow />
        </SvgButton>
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
            let aInt = a.split("/")
            const aDate = new Date(`${aInt[2]}-${aInt[0]}-${aInt[1]}`).getTime()
            let bInt = b.split("/")
            const bDate = new Date(`${bInt[2]}-${bInt[0]}-${bInt[1]}`).getTime()
        
            return docVersionDates === 'newest' ? bDate - aDate : aDate - bDate;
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
                        hitSlop={getResponsiveHeight(10)}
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
                    return docVersionDates === "newest" ? b.createdOn - a.createdOn : a.createdOn - b.createdOn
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
                          <SvgButton 
                            hitSlop={getResponsiveHeight(10)}                
                            onPress={() => {
                              setPreviewVersion(version)
                              setShowPreviewVersion(true)
                            }}>
                            <EcoEye />
                          </SvgButton>
      
                          <TouchableOpacity
                            hitSlop={getResponsiveHeight(8)}    
                            style={{
                              marginLeft: getResponsiveWidth(16),
                            }}
                            onPress={() => {
                              setPreviewVersion(version)
                              setShowLoadVersion(true)
                            }}
                          >
                            <Text style={{
                              fontSize: getResponsiveHeight(14),
                              color: '#93ddff',
                              fontFamily: 'Poppins-SemiBold',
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