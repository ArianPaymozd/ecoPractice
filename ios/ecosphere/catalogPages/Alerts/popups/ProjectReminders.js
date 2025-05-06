import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { ScrollView } from 'react-native-gesture-handler';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import SlideUp from '../../../../universalComponents/SlideUp';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoDeleteTick from '../../../assets/icons/EcoDeleteTick.svg';
import EcoNewEvent from '../../../assets/icons/EcoNewEvent.svg';
import EcoPalette from '../../../assets/icons/EcoPalette.svg';
import EcoRemind from '../../../assets/icons/EcoRemind.svg';
import EcoTrashRed from '../../../assets/icons/EcoTrashRed.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { replaceProjectID, replaceDocID, replaceDocUserState, replaceDocsSurveyVersion } from '../../../../slices/globalDataSlice';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';
import Project from '../../../components/Project';
import SvgButton from '../../../../ecoUI/SvgButton';
import Svg from 'react-native-svg';


const ProjectReminders = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		timeConverter,
    projects,
  } = useUniversalState();

  const {
    showProjectReminders, setShowProjectReminders,
    showNewReminder, setShowNewReminder,
    selectedProject, setSelectedProject,
    showEditReminder, setShowEditReminder,
    reminderProject,
    reminderColor,
    reminderTime,
    eventReminders,




    handleDeleteReminder,



  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
    <>
      <SlideUp
        toggler={() => {
        }}
        padding={true}
        zIndex={15}
      >
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: getResponsiveHeight(12),
          borderBottomColor: 'rgba(204,204,204,0.28)',
          borderBottomWidth: 1,
          marginTop: getResponsiveHeight(20),
        }}>
          <TouchableOpacity
            onPress={() => {
              setShowProjectReminders(false);
            }}
          >
            <Text style={{
              color: '#76B1CC',
              fontSize: getResponsiveHeight(13.5),
              fontFamily: 'Poppins-Medium',
            }}>
              Close
            </Text>
          </TouchableOpacity>
          
          <Text style={{
            color: '#f1f1f1',
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-Medium',
          }}>
            Project Reminders{' '}
            <Text style={{
              color: '#cccccc',
              fontSize: getResponsiveHeight(12.5),
              fontFamily: 'Poppins-Italic',
            }}>
              (automated)
            </Text>
          </Text>
          <Text style={{
            color: '#1e1e1e',
            fontSize: getResponsiveHeight(13.5),
            fontFamily: 'Poppins-Medium',
          }}>
            Close
          </Text>
        </View>

        <ScrollView style={{
          height: getResponsiveHeight(750),
        }}>
          <Pressable>
            <View style={{
              marginTop: getResponsiveHeight(24),
            }}>
            {projects.some(project => project.reminder) ? (
              projects.map((project, index) => {

                const time = eventReminders.find(reminder => reminder.value === project.reminder);

                if (project.reminder) {
                  return (
                    <View
                      key={index}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: getResponsiveHeight(30),
                      }}
                    >
                      <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                        <View
                          style={{
                            width: getResponsiveWidth(18),
                            height: getResponsiveHeight(18),
                            borderRadius: 2,
                            backgroundColor: project.color ? project.color : '#808080',
                          }}
                        />
                        <View style={{
                          flexDirection: 'column',
                          marginLeft: getResponsiveWidth(12),
                        }}>
                          <Text style={{
                            color: '#f1f1f1',
                            fontSize: getResponsiveHeight(13.5),
                            fontFamily: 'Poppins-Regular',
                            maxWidth: getResponsiveWidth(268),
                          }}
                          numberOfLines={1}
                          >
                            {project.projectName}
                          </Text>
                          <Text style={{
                            color: '#cccccc',
                            fontSize: getResponsiveHeight(11.5),
                            fontFamily: 'Poppins-Italic',
                            marginTop: getResponsiveHeight(4),
                          }}>
                            Reminder: {project.reminder ? `${time.label} before` : 'None'}
                          </Text>
                        </View>
                      </View>
        
                      <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                        <SvgButton
                          onPress = {() => {
                            setShowEditReminder(true);
                            setSelectedProject(project);
                          }}
                        >
                          <EcoEdit 
                            width={getResponsiveWidth(19)}
                            height={getResponsiveHeight(19)}
                          />
                        </SvgButton>

                        <View style={{marginLeft: getResponsiveHeight(16)}}/>
                        
                        <SvgButton
                          onPress={async() => await handleDeleteReminder(project)}
                        >
                          <EcoDeleteTick 
                            width={getResponsiveWidth(20)}
                            height={getResponsiveHeight(20)}
                          />
                        </SvgButton>
                      </View>

                    </View>
                  )
                }
              }
              )
            ) : (
              <Text style={{
                color: '#cccccc',
                fontSize: getResponsiveHeight(15),
                fontFamily: 'Poppins-Italic',
                textAlign: 'center',
                marginTop: getResponsiveHeight(280),
              }}>
                No reminders set up
              </Text>
            )}
            </View>

            <View style={{
              marginTop: getResponsiveHeight(44),
            }}/>
          </Pressable>
        </ScrollView>
      </SlideUp>
      <View style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        backgroundColor: '#282828',
        borderTopLeftRadius: 4, 
        borderTopRightRadius: 4,
        paddingHorizontal: getResponsiveWidth(16),
        paddingTop: getResponsiveHeight(12),
        paddingBottom: getResponsiveHeight(24),
        width: deviceWidth,
        zIndex: 20,
      }}>
        <TouchableOpacity style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}
          onPress={() => setShowNewReminder(true)}
        >
          <EcoNewEvent />
          <Text style={{
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-Medium',
            color: '#F1F1F1',
            marginLeft: getResponsiveWidth(12),
          }}>
            Add Reminder
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default ProjectReminders;
