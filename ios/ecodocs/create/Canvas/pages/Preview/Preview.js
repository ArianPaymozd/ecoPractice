import { Text, Touchable, TouchableOpacity, View, ScrollView, Pressable } from "react-native"
import { useUniversalState } from "../../../../../Context"
import EcoX from '../../../../assets/icons/EcoX.svg';
import EcoUndo from '../../../../assets/icons/EcoUndo.svg'
import EcoRedo from '../../../../assets/icons/EcoRedo.svg'
import EcoSave from '../../../../assets/icons/EcoSave.svg'
import EcoMore from '../../../../assets/icons/EcoMore.svg'
import TextComponent from "../../../../consume/elements/TextComponent";
import SingleLineInput from "../../../../consume/elements/SingleLineInput";
import usePreviewHelpers from "./usePreviewHelpers";
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Animateditem from "./Animateditem";
import DragableItem from "./DragableItem";
import Seperator from "./Seperator";
import StaticItem from "./StaticItem";

const Preview = ({useCanvasHelpers, useCreateHelpers}) => {
	const {
		deviceHeight,
		deviceWidth,
		getResponsiveHeight,
		getResponsiveWidth,
		setPopupMsgState,
    setClearPopupState,
	} = useUniversalState()

	const helpers = usePreviewHelpers({useCanvasHelpers, useCreateHelpers})

	const {
		selectedElement, setSelectedElement,
		display, setDisplay,	
		blocks, setBlocks,
		displaySeperators, setDisplaySeperators,
		isStatic, setIsStatic,


		drag,




		handleRedo,
		handleUndo,
		handleSubmit,

	} = helpers

	const {
		setShowPreviewMode,
		previewElements, setPreviewElements,
		moving, setMoving,


		styles,
	} = useCanvasHelpers

	const {
		setShowModal,
	} = useCreateHelpers

	return (
		<GestureHandlerRootView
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
				justifyContent: 'space-between',
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				<TouchableOpacity
					onPress={() => setShowPreviewMode(false)}>
					<EcoX />
				</TouchableOpacity>

				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					<TouchableOpacity 
						style={{marginRight: getResponsiveWidth(24)}}
						onPress={() => handleUndo()}
					>
						<EcoUndo />
					</TouchableOpacity>

					<TouchableOpacity 
						style={{marginRight: getResponsiveWidth(24)}}
						onPress={() => handleRedo()}
					>
						<EcoRedo />
					</TouchableOpacity>

					<TouchableOpacity 
						onPress={() => handleSubmit()}
					>
						<Text
							style={{
								fontFanmily: 'Poppins-SemiBold',	
								fontSize: getResponsiveHeight(15),
								color: "#93DDFF",
							}}
						>
							Next
						</Text>
					</TouchableOpacity>
				</View>
			</View>

			<Text style={{
				...styles.regular,
				fontSize: getResponsiveHeight(13),
				marginTop: getResponsiveHeight(44),
				marginBottom: getResponsiveHeight(16),
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				This is what your teammates will see. Drag and drop questions to rearrange them. 
			</Text>

			<ScrollView style={{
				backgroundColor: '#f1f1f1', 
				height: getResponsiveHeight(666),
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				{
					!isStatic && 
					<GestureDetector gesture={drag}>
						<Pressable>
						{
							display && display.flatMap((element, idx) => {
								
								return [<Animateditem element={element} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} idx={idx} />]
								
							})
						}
						{
							displaySeperators && displaySeperators.flatMap((element, idx) => {
								
								return [<Seperator element={element} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} idx={idx} />]
								
							})
						}
						</Pressable>
					</GestureDetector>
				}
				{
					isStatic && 
						<Pressable>
						{
							display && display.flatMap((element, idx) => {
								
								return [<StaticItem element={element} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} idx={idx} />]
								
							})
						}
						</Pressable>
				}
			</ScrollView>

			<View style={{
				backgroundColor: '#1e1e1e',
				borderTopRightRadius: 10,
				borderTopLeftRadius: 10,
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				<Text style={{
					...styles.italic,
					fontSize: getResponsiveHeight(13.5),
					marginBottom: getResponsiveHeight(28),
					marginTop: getResponsiveHeight(12),
				}}>
					Preview Mode
				</Text>
			</View>

		</GestureHandlerRootView>
	)
}

export default Preview;