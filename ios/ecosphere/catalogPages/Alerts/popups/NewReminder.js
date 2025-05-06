import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput, Touchable } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import Popup from '../../../../ecoUI/Popup';
import EcoButton from '../../../../ecoUI/EcoButton';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import { replaceReminderProject, replaceReminderColor, replaceReminderTime } from '../../../slices/projectRenderSlice';



const NewReminder = ({useAlertHelpers}) => {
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
  } = useUniversalState();

	const {
		showProjectReminders, setShowProjectReminders,
		showNewReminder, setShowNewReminder,
		showReminderProject, setShowReminderProject,
		showReminderColor, setShowReminderColor,
		showReminderTime, setShowReminderTime,
		reminderProject,
		reminderColor,
		reminderTime,



		handleCreateReminder,


  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
		<Popup
				title='Add reminder'
		>
			<View style={{
				flexDirection: 'column',
				marginTop: getResponsiveHeight(24),
				borderBottomColor: 'rgba(204,204,204,0.28)',
				borderBottomWidth: 1,
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(13),
					color: '#ededed',
					fontFamily: 'Poppins-Medium',
					marginBottom: getResponsiveHeight(12),
				}}>
					Project * 
				</Text>

				<TouchableOpacity 
					onPress={() => {setShowReminderProject(true)}}
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						alignItems: 'center',
						paddingBottom: getResponsiveHeight(10),
					}}>
					<Text style={{
						fontSize: getResponsiveHeight(13.5),
						color: reminderProject.projectName ? '#f1f1f1' : '#cccccc',
						fontFamily: reminderProject.projectName ? 'Poppins-Regular' : 'Poppins-Italic',						
					}}>
						{reminderProject.projectName ? reminderProject.projectName : 'Select project'}
					</Text>

					<EcoBack 
						height={getResponsiveHeight(14)}
						width={getResponsiveHeight(14)}
						transform={[{ rotate: '270deg' }]}
					/>
				</TouchableOpacity>
			</View>

			<View style={{
				flexDirection: 'column',
				marginTop: getResponsiveHeight(24),
				borderBottomColor: 'rgba(204,204,204,0.28)',
				borderBottomWidth: 1,
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(13),
					color: '#ededed',
					fontFamily: 'Poppins-Medium',
					marginBottom: getResponsiveHeight(12),
				}}>
					Color 
				</Text>
				
				<TouchableOpacity 
					onPress={() => {setShowReminderColor(true)}}
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						alignItems: 'center',
						paddingBottom: getResponsiveHeight(10),
					}}>
						<View style={{
							flexDirection: 'row',
							alignItems: 'center',
						}}>
							<View style={{
								height: getResponsiveHeight(18),
								width: getResponsiveWidth(18),
								borderRadius: 2, 
								backgroundColor: reminderColor.color ? reminderColor.color : '#808080',
								marginRight: getResponsiveWidth(10),
							}}/>
							<Text style={{
								fontSize: getResponsiveHeight(13.5),
								color: reminderColor.label ? '#f1f1f1' : '#cccccc',
								fontFamily: reminderColor.label ? 'Poppins-Regular' : 'Poppins-Italic',						
							}}>
								{reminderColor.label ? reminderColor.label : 'None'}
							</Text>
						</View>

					<EcoBack 
						height={getResponsiveHeight(14)}
						width={getResponsiveHeight(14)}
						transform={[{ rotate: '270deg' }]}
					/>
				</TouchableOpacity>
			</View>

			<View style={{
				flexDirection: 'column',
				marginTop: getResponsiveHeight(24),
				marginBottom: getResponsiveHeight(40),
			}}>
				<Text style={{
					color: '#ededed',
					fontSize: getResponsiveHeight(13),
					fontFamily: 'Poppins-Medium',
				}}>
					Remind before *
				</Text>
				<TouchableOpacity
					onPress={() => setShowReminderTime(true)}
					style={{
						marginTop: getResponsiveHeight(12),
						width: getResponsiveWidth(326),
						borderWidth: 1, 
						borderColor: '#5d5d5d',
						borderRadius: 2,
						flexDirection: 'row',
						justifyContent: 'space-between',
						alignItems: 'center',
						height: getResponsiveHeight(34),
					}}
				>
					<Text style={{
						color: reminderTime.label ? '#f1f1f1' : "#cccccc",
						fontSize: getResponsiveHeight(13.5),
						fontFamily: reminderTime.label ? 'Poppins-Regular' : 'Poppins-Italic',	
						paddingHorizontal: getResponsiveWidth(8),
					}}>
						{reminderTime.label ? reminderTime.label : 'None'}
					</Text>
					<View style={{
						borderTopRightRadius: 2, 
						borderBottomRightRadius: 2,
						backgroundColor: '#4b4b4b',
						alignItems: 'center',
						justifyContent: 'center',
						height: getResponsiveHeight(32),
						width: getResponsiveWidth(30),
					}}>
						<EcoBack
							transform={[{rotate: '270deg'}]}
							height={getResponsiveHeight(11)}
						/>
					</View>
				</TouchableOpacity>
			</View>

			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
			}}>
				<EcoButton 
					subtext={'Cancel'}
					borderColor='#707070'
					border={true}
					onPress={() => {
						dispatch(replaceReminderProject({}));
						dispatch(replaceReminderColor({}));
						dispatch(replaceReminderTime({}));
						setShowNewReminder(false);
					}}
				/>
				<EcoButton 
					subtext={'Save'}
					color={'#76B1CC'}
					onPress={ () => {
						handleCreateReminder();
					}}
				/>
			</View>
		</Popup>
);
};

export default NewReminder;
