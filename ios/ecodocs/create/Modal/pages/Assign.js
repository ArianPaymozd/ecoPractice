import { Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import { useGlobalState } from "../../../Context";

const Assign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    roles,
    surveys,
  } = useUniversalState()

  const {
    docInfo,
   } = useGlobalState()
  
  const {
    modalDoc,
    setShowAssignDocument,
    assignmentStatus, setAssignmentStatus,



    handleCreateSurvey,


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
          paddingHorizontal: getResponsiveWidth(16),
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

      <View style={{      
        paddingBottom: getResponsiveHeight(40),
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(204,204,204,0.24)',}}>
      </View>

      {roles.map((role, index) => {
        const survey = surveys.find(survey => survey.userEmail === role.email && survey.formID === modalDoc.formID && survey.versionID === modalDoc.currentVersion)
        return <View style={{      
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(204,204,204,0.24)',
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: getResponsiveWidth(16),
            paddingVertical: getResponsiveHeight(16),
            justifyContent: 'space-between',
          }}>
  
            <View style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}>
              <View style={{
                marginRight: getResponsiveWidth(12),
                justifyContent: 'flex-start',
              }}>
                <View style={{
                  borderRadius: 9999,
                  width: getResponsiveWidth(36),
                  height: getResponsiveHeight(36),
                  backgroundColor: 'white'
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
                  {role.name}
                </Text>
  
                {survey !== undefined && survey.completed &&
                  <>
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
                  </>
                }
              </View>
            </View>
  
            { survey !== undefined &&
              <TouchableOpacity>
                <Text style={{
                  fontSize: getResponsiveHeight(13),
                  fontFamily: 'Poppins-Italic',
                  color: '#c0c0c0',
                }}>
                  Assigned
                </Text>
              </TouchableOpacity>
            }
            { survey === undefined &&
              <TouchableOpacity
                onPress={() => {handleCreateSurvey(role)}}
              >
                <Text style={{
                  fontSize: getResponsiveHeight(13),
                  fontFamily: 'Poppins-SemiBold',
                  color: '#93ddff'
                }}>
                  Assign
                </Text>
              </TouchableOpacity>
            }
  
            {survey !== undefined && survey.completed &&
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Text style={{
                  fontSize: getResponsiveHeight(12),
                  marginRight: getResponsiveWidth(8),
                  fontFamily: 'Poppins-Italic',
                  color: '#9a9a9a',
                }}>
                  Completed
                </Text>
                <EcoCheck 
                  width={getResponsiveWidth(11)}
                  height={getResponsiveHeight(8)}
                  stroke='#9a9a9a'
                  strokeWidth={1.5}
                />
              </View>
            }
  
          </View>
        </View>
      })}

    </View>
  )
}

export default Assign