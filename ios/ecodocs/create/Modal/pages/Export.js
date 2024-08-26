import { Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { LinearGradient } from 'expo-linear-gradient';

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';

const Export = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowExport,
    exportList, setExportList,
    exportSelected, setExportSelected,
    setShowPreview,



    handleAddExport,
    handleRemoveExport,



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
        zIndex: 30,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: getResponsiveHeight(76),
        paddingHorizontal: getResponsiveWidth(16),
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
        marginTop: getResponsiveHeight(8),
        paddingHorizontal: getResponsiveWidth(16),
      }}>
        Select a teammate{`’`}s response to export.
      </Text>

      <View style={{      
        paddingBottom: getResponsiveHeight(44),
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(204,204,204,0.24)',}}>
      </View>


      <View style={{
        flexDirection: 'row',
        // alignItems: 'flex-start',
        paddingVertical: getResponsiveHeight(16),
        paddingHorizontal: getResponsiveWidth(16),
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(204,204,204,0.24)',
      }}>
        <View style={{
          flexDirection: 'row',
        }}>
          <View style={{
            marginRight: getResponsiveWidth(12),
            justifyContent: 'flex-start',
          }}>
            <View style={{
              borderRadius: 9999,
              width: getResponsiveWidth(36),
              height: getResponsiveHeight(36),
              backgroundColor: 'white',
              borderColor: exportSelected ? '#76B1CC' : '#cccccc',
              borderWidth: exportSelected ? 2.25 : 0,
            }}>
            </View>

          </View>

          <View style={{
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}>
            <Text style={{
              ...styles.modalText,
              fontSize: getResponsiveHeight(13),  
            }}
            numberOfLines={1}
            maxwidth={getResponsiveWidth(229)}
            >
              [NAME]
            </Text>

            <Text style={{
              marginTop: getResponsiveHeight(4),
              fontSize: getResponsiveHeight(12.5),
              ...styles.subtext,
            }}>
              Date completed: [DATE]
            </Text>
            
            <TouchableOpacity>
              <Text style={{
                marginTop: getResponsiveHeight(12),
                fontSize: getResponsiveHeight(12.5), 
                color: '#93ddff',
                fontFamily: 'Poppins-Medium',
              }}>
                Preview Response
              </Text>
            </TouchableOpacity>

          </View>
        </View>
        
        {!exportSelected ?
          <View style={{
            justifyContent: 'center',
          }}>
            <TouchableOpacity 
              onPress={() => {
                setExportSelected(true);
                // handleAddExport();
              }}
              style={{
                borderWidth: 1.75,
                borderColor: '#cccccc',
                borderRadius: 2,
                width: getResponsiveWidth(21),
                height: getResponsiveHeight(21),
              }}
            /> 
            </View>
          :
          <View style={{
            justifyContent: 'center',
          }}>
            <TouchableOpacity 
              onPress={() => {
                setExportSelected(false);
                // handleRemoveExport();
              }}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 2,
                width: getResponsiveWidth(21),
                height: getResponsiveHeight(21),
                backgroundColor: '#76B1CC',
              }}
            >
              <EcoCheck 
                stroke='#f1f1f1'
                strokeWidth={2}
                width={getResponsiveWidth(14)}
                height={getResponsiveHeight(10)}
              />
            </TouchableOpacity>
          </View>
        }

      </View>

      <View 
        style={{
          flex: 1, 
          justifyContent: 'flex-end',
          paddingHorizontal: getResponsiveWidth(16),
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
            disabled = {exportList.length <= 0}
            style={{
              ...styles.fillButton,
              backgroundColor: exportList.length <= 0 ? '#3f3f3f' : '#76B1CC',
              width: getResponsiveWidth(358),
              paddingVertical: getResponsiveHeight(13),
            }}>
            <Text style={{
              ...styles.headerText, 
              color: exportList.length <= 0 ? '#727272' : '#f1f1f1',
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