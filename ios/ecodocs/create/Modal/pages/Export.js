import { Image, Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"
import { LinearGradient } from 'expo-linear-gradient';

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import EcoButton from "../../../../ecoUI/EcoButton";

const Export = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    surveys,
    timeConverter,
    roles,
    isTablet,
  } = useUniversalState()

  const {
    surveyElements,
    docInfo,
  } = useGlobalState()

  const {
    setShowExport,
    exportList, setExportList,
    exportSelected, setExportSelected,
    setShowPreview,
    showTeammateResponse, setShowTeammateResponse,



    handleAddExport,
    handleRemoveExport,
    handleExportPreview,
    handleExport,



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
            fontSize: getResponsiveHeight(18),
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
        paddingBottom: getResponsiveHeight(40),
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(204,204,204,0.24)',}}>
      </View>

      {
        surveys.filter((survey) => survey.completed === true && survey.formID === docInfo.formID).map((survey, index) => {
          const pfp = roles.find((role) => role.email === survey.userEmail).pfp
        return (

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
              <Image
                source={{uri: pfp}}
                style={{
                  borderRadius: 9999,
                  width: getResponsiveWidth(36),
                  height: getResponsiveHeight(36),
                  backgroundColor: 'white',
                  borderColor: exportSelected ? '#76B1CC' : '#cccccc',
                  borderWidth: exportSelected ? 2.25 : 0,
                }}
              />
  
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
                {survey.userName}
              </Text>
  
              <Text style={{
                marginTop: getResponsiveHeight(8),
                fontSize: getResponsiveHeight(12),
                ...styles.subtext,
              }}>
                Date completed: {timeConverter(survey.completedOn).date}
              </Text>
              
              <TouchableOpacity
                onPress={() => 
                  handleExportPreview(survey)
                }
              >
                <Text style={{
                  marginTop: getResponsiveHeight(20),
                  fontSize: getResponsiveHeight(12.5), 
                  color: '#93ddff',
                  fontFamily: 'Poppins-SemiBold',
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
                  handleAddExport(survey);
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
                  handleRemoveExport(survey);    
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
      )})
      }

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
            onPress={() => handleExport()}
            style={{
              ...styles.fillButton,
              backgroundColor: exportList.length <= 0 ? '#3f3f3f' : '#76B1CC',
              width: getResponsiveWidth(358),
              paddingVertical: getResponsiveHeight(13),
            }}
          >
            <Text style={{
              ...styles.headerText, 
              color: exportList.length <= 0 ? '#727272' : '#f1f1f1',
              fontSize: getResponsiveHeight(14),
              fontFamily: 'Poppins-Bold',
            }}>
              Export
            </Text>
          </TouchableOpacity>
          <EcoButton
            subtext='Export'
            disabled = {exportList.length <= 0}
            onPress={() => handleExport()}
            color= {exportList.length ? '#76B1CC' : '#3F3F3F'}
            width={isTablet ? 348 : 358}
            textColor={exportList.lengthh ? '#f1f1f1' : '#727272'}
          />
        </LinearGradient>
      </View>

    </View>
  )
}

export default Export