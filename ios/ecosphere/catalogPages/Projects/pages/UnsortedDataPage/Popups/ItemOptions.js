import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../../../Context";
import SlideUp from "../../../../../../universalComponents/SlideUp";
import { useDispatch } from "react-redux";
import EcoUserProfileEdit from '../../../../../assets/icons/EcoUserProfileEdit.svg';
import EcoTrashRed from '../../../../../assets/icons/EcoTrashRed.svg';
import { openUnsortedArchive, closeUnsortedSlideUpAction, openUnsortedRename, closeSelectorMode } from "../../../../../slices/projectRenderSlice";
import { useGlobalState } from "../../../../../Context";


const ItemOptions = ({ useUnsortedHelpers }) => {
	const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
  } = useUniversalState();

	const {
		setShowMainNav
	} = useGlobalState()

	const {
		handleEditAsset
	} = useUnsortedHelpers;

	const dispatch = useDispatch();

	return (
		<SlideUp
			padding={true}
			toggler = {() => {
				dispatch(closeUnsortedSlideUpAction());
				setShowMainNav(true);
			}}
			zIndex={15}
		>
			<Pressable 
				onPress={() => {handleEditAsset()}}
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginTop: getResponsiveHeight(28),
				}}
			>
				<EcoUserProfileEdit 
					height={getResponsiveHeight(20)}
					width={getResponsiveWidth(20)}
				/>
				<Text style={{
					fontSize: getResponsiveHeight(16),
					color: '#F1F1F1',
					fontFamily: 'Poppins-Medium',
					marginLeft: getResponsiveWidth(23),
				}}>
					Edit
				</Text>
			</Pressable>

			<Pressable 
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginTop: getResponsiveHeight(28),
				}}
				onPress={() => dispatch(openUnsortedRename())}
			>
				<EcoUserProfileEdit 
					height={getResponsiveHeight(20)}
					width={getResponsiveWidth(20)}
				/>
				<Text style={{
					fontSize: getResponsiveHeight(16),
					color: '#F1F1F1',
					fontFamily: 'Poppins-Medium',
					marginLeft: getResponsiveWidth(23),
				}}>
					Rename
				</Text>
			</Pressable>

			<Pressable 
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginTop: getResponsiveHeight(28),
					marginBottom: getResponsiveHeight(48),
				}}
				onPress={() => dispatch(openUnsortedArchive())}
			>
				<EcoTrashRed />
				<Text style={{
					fontSize: getResponsiveHeight(16),
					color: '#CF6679',
					fontFamily: 'Poppins-SemiBold',
					marginLeft: getResponsiveWidth(23),
				}}>
					Archive
				</Text>
			</Pressable>
		</SlideUp>
	)
}

export default ItemOptions;