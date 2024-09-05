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

const Preview = ({useCanvasHelpers, useCreateHelpers}) => {
	const {
		deviceHeight,
		deviceWidth,
		getResponsiveHeight,
		getResponsiveWidth,
		setPopupMsgState,
    setClearPopupState,
	} = useUniversalState()

	const {
		selectedElement, setSelectedElement,
		loading, setLoading,


		currentIndex,
		prevIndex,
		order,


		dragStyles,
		underStyles,
		overStyles,
		selectedHeight,


		drag,


		handleSelectElement,
	} = usePreviewHelpers(useCanvasHelpers)

	const {
		setShowPreviewMode,
		previewElements, setPreviewElements,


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
					<TouchableOpacity style={{marginRight: getResponsiveWidth(24)}}>
						<EcoUndo />
					</TouchableOpacity>

					<TouchableOpacity style={{marginRight: getResponsiveWidth(24)}}>
						<EcoRedo />
					</TouchableOpacity>

					<TouchableOpacity style={{marginRight: getResponsiveWidth(24)}}>
						<EcoSave />
					</TouchableOpacity>

					<TouchableOpacity onPress={() => setShowModal(true)}>
						<EcoMore />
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
			}}>
				<GestureDetector gesture={drag}>
					<Pressable>
					{
						!loading && previewElements && previewElements.sort((a, b) => a.index - b.index).map((element, idx) => {
							return (
								<Animated.View
									key={element.elementID}
									onPressIn={() => handleSelectElement(element)}
									style={[
										{
											position: selectedElement && selectedElement.elementID === element.elementID ? 'absolute' : 'relative',
											width: '100%',
											marginTop: selectedElement && idx === currentIndex + 1 ? order.current[element.elementID].height : 0,
										},
										selectedElement && selectedElement.elementID === element.elementID ? dragStyles : {transform: [{translateY: 0}]},
									]}
									onLayout={(event) => {
										const {layout} = event.nativeEvent
										if (order.current[element.elementID].height !== 0) return
										order.current[element.elementID] = {
											...order.current[element.elementID],
											height: layout.height,
											y: layout.y,
										}
									}}
								>
									<TouchableOpacity 
										onPressIn={() => handleSelectElement(element)}
										style={{
											position: "absolute",
											top: 0,
											left: 0,
											width: "100%",
											height: "100%",
											zIndex: 10,
										}}
									/>
									{element.elementType === "text" && <TextComponent element={element} />}
									{element.elementType === "singleLineText" && <SingleLineInput element={element} />}
								</Animated.View>
							)
						})
					}
					</Pressable>
				</GestureDetector>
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