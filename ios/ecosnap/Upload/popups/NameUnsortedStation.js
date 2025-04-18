import { Text, TextInput, TouchableOpacity, View, Platform, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView} from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import EcoButton from "../../../ecoUI/EcoButton"
import PopupInputVer from "../../../ecoUI/PopupInputVer"
import EcoBackArrow from "../../assets/icons/EcoBackArrow"
import EcoBlueCheck from '../../../assets/EcoBlueCheck'
import { replaceProjectName, replaceProjectID} from "../../../slices/globalDataSlice"
import { replaceAppState, triggerPopupMsgClear, replacePopupMsg } from "../../../slices/globalValuesSlice"
import { useDispatch } from "react-redux";

const NameUnsortedStation = ({useUploadHelpers}) => {
	const {
		deviceWidth,
		deviceHeight,
		getResponsiveHeight,
		getResponsiveWidth,
		isTablet,
		stationData,
		stationID,
		projects,
}	 = useUniversalState();

	const {
		setCreatingStation,
		newStationName, setNewStationName,
		setShowUploadOptions,
		setShowProjectPicker,
		selectedProject, setSelectedProject,
		setShowUnsortedWarning, 
		unsortedName, setUnsortedName,
		allProjectNames,
		selectedStation,
		

		handleCreateStation,
		handleUnsortedName,
		handleNameUnsorted,
		handleMoveUnsortedProject,


		styles,

	} = useUploadHelpers

	const dispatch = useDispatch();

	return (
		<TouchableWithoutFeedback 
			onPress={Keyboard.dismiss}
		>
			<KeyboardAvoidingView 
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				keyboardVerticalOffset={getResponsiveHeight(-160)	}
				style={{
					justifyContent: 'center',
					zIndex: 15, 
					flex: 1,
					paddingHorizontal: getResponsiveWidth(16),
					position: 'absolute',
					top: 0,
					left: 0,
					width: deviceWidth,
					height: deviceHeight,
					backgroundColor: 'rgba(0,0,0,0.83)',
				}}
			>
			<View style={{
				paddingVertical: getResponsiveHeight(24),
				paddingHorizontal: getResponsiveWidth(16),
				backgroundColor: '#171717',
				borderRadius: 7, 
			}}>
				<Text style={{ 
					fontFamily: 'Poppins-SemiBold', 
					fontSize: getResponsiveHeight(16), 
					color: '#F1F1F1' 
				}}>
					Finish Naming 
					{selectedStation.oneOff ? ' One-Off' : ' Photo Station'}
				</Text>
				<TouchableOpacity
					hitSlop={{top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveWidth(10)}}
					onPress={() => {Keyboard.dismiss(); setShowProjectPicker(true)}}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						marginTop: getResponsiveHeight(16),
						alignSelf: 'flex-start',
					}}>
						<Text style={{
							fontFamily: 'Poppins-Italic', 
							fontSize: getResponsiveHeight(13),
							color: '#afafaf',
							marginRight: selectedProject.length ? getResponsiveWidth(4) : getResponsiveWidth(8),
						}}>
							{!selectedProject.length ? '(Optional) Select Project Location' : selectedProject}
						</Text>
					{!selectedProject.length ? 
						<EcoBackArrow 
							stroke='#f1f1f1'
							transform={[{rotate: '270deg'}]}
							width={14}
							height={12}
						/> 
						:
						<EcoBlueCheck 
							width={14}
							height={10}
						/>
					}
				</TouchableOpacity>
				<Text style={{
					fontFamily: 'Poppins-Medium', 
					fontSize: getResponsiveHeight(12.5),  
					color: '#ededed', 
					marginTop: getResponsiveHeight(40),
				}}>
					{selectedStation.oneOff ? 'One-Off' : 'Photo Station'} Name
				</Text>
					<TextInput
						numberOfLines={1}
						style={{
							color: '#f1f1f1',
							borderBottomWidth: 1.5,
							borderColor: '#717171',
							marginTop: getResponsiveHeight(16),
							...styles.inputText,
							paddingBottom: getResponsiveHeight(12),
						}}
						value={unsortedName}
						onChangeText={handleUnsortedName}
						placeholderTextColor='#afafaf'
						placeholderStyle='Poppins-Regular'
						placeholder={selectedStation.oneOff ? 'Untitled One-Off Photo' : stationData.find((station) => station.stationID === stationID).stationName}
						keyboardAppearance="dark"
					/>
				<View
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						marginTop: getResponsiveHeight(52),
					}}
				>
					<EcoButton 
						subtext={'Back'}
						borderColor='#707070'
						border={true}
						onPress={() => {
							setShowUnsortedWarning(true);
						}}
					/>
					<EcoButton
						subtext='Complete'
						onPress={() => {
							selectedProject.length ? handleMoveUnsortedProject() : null;
							unsortedName.length ? handleNameUnsorted() : null;
							dispatch(replaceProjectID(''));
							dispatch(replaceAppState(0));
							dispatch(replacePopupMsg({ message: `Photos created!`, success: true }));
							dispatch(triggerPopupMsgClear());
						}}
						color= {'#76B1CC'}
						textColor={'#f1f1f1'}
					/>
				</View>
			</View>
			</KeyboardAvoidingView>
		</TouchableWithoutFeedback>
	)

}

export default NameUnsortedStation;