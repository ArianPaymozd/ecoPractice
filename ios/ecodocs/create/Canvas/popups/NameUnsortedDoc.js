import { Text, TextInput, TouchableOpacity, View, Platform, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView} from "react-native"

import { useDispatch } from "react-redux";
import { useUniversalState } from "../../../../Context";
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import EcoBlueCheck from "../../../../assets/EcoBlueCheck.svg"
import { useGlobalState } from "../../../Context";
import EcoButton from "../../../../ecoUI/EcoButton";
import Picker from "../../../../universalComponents/Picker";

const NameUnsortedDoc = ({useCanvasHelpers}) => {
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
	docInfo
} = useGlobalState();

	const {
		setShowProjectPicker,
		selectedProject, setSelectedProject,
		setShowUnsortedWarning, 
		unsortedName, setUnsortedName,
		cameFromSave,
		setShowAssignUnsorted,
		allProjectNames,
		

		handleUnsortedName,
		handleMoveDoc,

	} = useCanvasHelpers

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
				backgroundColor: '#1E1E1E',
				borderRadius: 7, 
			}}>
				<Text style={{ 
					fontFamily: 'Poppins-SemiBold', 
					fontSize: getResponsiveHeight(16), 
					color: '#F1F1F1' 
				}}>
					Finish Naming Doc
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
					Doc Name
				</Text>
					<TextInput
						numberOfLines={1}
						style={{
							color: '#f1f1f1',
							borderBottomWidth: 1.5,
							borderColor: '#717171',
							marginTop: getResponsiveHeight(16),
							paddingBottom: getResponsiveHeight(12),
						}}
						value={unsortedName}
						onChangeText={setUnsortedName}
						placeholderTextColor='#afafaf'
						placeholderStyle='Poppins-Regular'
						placeholder={docInfo.formName}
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
						subtext={'Cancel'}
						borderColor='#707070'
						border={true}
						onPress={() => {
							setShowAssignUnsorted(false);
						}}
					/>
					<EcoButton
						subtext='Complete'
						onPress={() => {
							handleMoveDoc()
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

export default NameUnsortedDoc;