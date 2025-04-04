import { Text, Touchable, TouchableOpacity, View, ScrollView, Pressable } from "react-native"
import { useUniversalState } from "../../../../../Context"
import EcoX from '../../../../assets/icons/EcoX.svg';
import EcoUndo from '../../../../assets/icons/EcoUndo.svg'
import EcoRedo from '../../../../assets/icons/EcoRedo.svg'
import EcoSave from '../../../../assets/icons/EcoSave.svg'
import EcoMore from '../../../../assets/icons/EcoMore.svg'
import TextComponent from "../../../../global/elements/TextComponent";
import SingleLineInput from "../../../../global/elements/SingleLineInput";
import usePreviewHelpers from "./usePreviewHelpers";
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Animateditem from "./Animateditem";
import DragableItem from "./DragableItem";
import Seperator from "./Seperator";
import StaticItem from "./StaticItem";
import { useGlobalState } from "../../../../Context";
import SvgButton from "../../../../../ecoUI/SvgButton";
import AssignConditional from "./AssignConditional";
import EcoArrow from "../../../../assets/icons/EcoArrow.svg";

const Preview = ({ useCanvasHelpers, useCreateHelpers }) => {
	const {
		deviceHeight,
		deviceWidth,
		getResponsiveHeight,
		getResponsiveWidth,
		isTablet, 
		getResponsiveTabletHeight,
		getResponsiveTabletWidth,
	} = useUniversalState()

	const {
		setShowPreviewMode,
		cameFromModal,
	} = useGlobalState()

	const helpers = usePreviewHelpers({ useCanvasHelpers, useCreateHelpers })

	const {
		selectedElement, setSelectedElement,
		display, setDisplay,
		blocks, setBlocks,
		displaySeperators, setDisplaySeperators,
		isStatic, setIsStatic,
		checkedItems,
		totalHeight,
		showAssignConditional, setShowAssignConditional,
		handleCheckboxPress,

		listRef,
		listDisplayRef,
		drag,


		handleRedo,
		handleUndo,
		handleSubmit,
		handleBack,
		handleToggleStatic,
	} = helpers

	const {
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
				backgroundColor: '#1E1E1E',
				zIndex: 30,
			}}
		>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				marginTop: isTablet ? getResponsiveTabletHeight(32) : getResponsiveHeight(60),
				justifyContent: 'space-between',
				paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
				paddingBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16),
			}}>
				<SvgButton
					onPress={() => handleBack()}>
					<EcoArrow 
						height={isTablet ? getResponsiveTabletHeight(18): getResponsiveHeight(20)}
						width={isTablet ? getResponsiveTabletWidth(18) : getResponsiveWidth(20)}
					/>
				</SvgButton>

				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between',
				}}>
					<TouchableOpacity
						onPress={() => handleToggleStatic()}
						hitSlop={getResponsiveHeight(10)}
						style={{
							borderRadius: 50,
							width: isTablet ? getResponsiveTabletWidth(32) : getResponsiveWidth(28),
							height: isTablet ? getResponsiveTabletHeight(18) : getResponsiveHeight(16),
							marginRight: isTablet ? getResponsiveTabletWidth(28) : getResponsiveWidth(24),
							paddingHorizontal: isTablet ? getResponsiveTabletWidth(4) : getResponsiveWidth(2),
							justifyContent: 'center',
							alignItems: isStatic ? 'flex-start' : 'flex-end',
							borderWidth: isTablet ? 2 : 2,
							borderColor: isStatic ? '#F1F1F1' : '#76B1CC',
							backgroundColor: isStatic ? 'transparent' : '#76B1CC',
						}}
					>
						<View
							style={{
								height: isTablet ? getResponsiveTabletHeight(10) : getResponsiveHeight(8),
								width: isTablet ? getResponsiveTabletWidth(10) : getResponsiveWidth(8),
								borderRadius: 50,
								borderWidth: isTablet ? 2 : 2,
								borderColor: "#F1F1F1",
								backgroundColor: isStatic ? 'transparent' : '#F1F1F1',
							}}
						/>
					</TouchableOpacity>
					<SvgButton
						hitSlop={getResponsiveHeight(10)}
						style={{ marginRight: isTablet ? getResponsiveTabletWidth(28) : getResponsiveWidth(24) }}
						onPress={() => handleUndo()}
					>
						<EcoUndo 
							height={isTablet ? getResponsiveTabletHeight(20): getResponsiveHeight(20)}
							width={isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(20)}
						/>
					</SvgButton>

					<SvgButton
						hitSlop={getResponsiveHeight(10)}
						style={{ marginRight: isTablet ? getResponsiveTabletWidth(28) : getResponsiveWidth(24) }}
						onPress={() => handleRedo()}
					>
						<EcoRedo 
							height={isTablet ? getResponsiveTabletHeight(20): getResponsiveHeight(20)}
							width={isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(20)}
						/>
					</SvgButton>

					<TouchableOpacity
						hitSlop={getResponsiveHeight(10)}
						onPress={() => handleSubmit()}
					>
						<Text
							style={{
								fontFamily: 'Poppins-SemiBold',
								fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(15),
								color: "#93DDFF",
							}}
						>
							Next
						</Text>
					</TouchableOpacity>
				</View>
			</View>

			{/* <Text style={{
				...styles.regular,
				fontSize: getResponsiveHeight(13),
				marginTop: getResponsiveHeight(44),
				marginBottom: getResponsiveHeight(16),
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				{isStatic
					? "This is what your teammates will see. Double check that questions and answers are ordered correctly. Toggle option above to rearrange and reorder questions."
					: "Double check that questions and answers are paired correctly. Drag, drop, or reorder questions/answers to rearrange them. Toggle option above."
				}
			</Text> */}

			<ScrollView style={{
				backgroundColor: '#f1f1f1',
				height: deviceHeight,
				paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
				paddingTop: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(16),
			}}>
				<Pressable>
					{
						!isStatic &&
						<GestureDetector gesture={drag}>
							<View>
								{/* <Animateditem data={listDisplayRef.current.head} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} /> */}
								{
									display && display.flatMap((element, idx) => {
										const found = listRef.current.find(element.elementID)
										return [<Animateditem element={found.value} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} idx={idx} />]
									})
								}
								<View style={{
									flexDirection: 'row',
									justifyContent: 'space-between',
								}}>
									<Text style={{
										fontSize: getResponsiveHeight(12.5),
										color: '#1e1e1e',
										fontFamily: 'Inter-Regular'
									}}>
										Required
									</Text>

									<TouchableOpacity
										//onPress={() => handleUpdatePermissions(selectedMember.email, 'edit', !selectedMember[`${modalProjectID}_edit`])}
										style={{
											height: getResponsiveHeight(16),
											width: getResponsiveWidth(28),
											backgroundColor: '#76B1CC',
											//borderWidth: selectedMember[`${modalProjectID}_edit`] ? 0 : 2,
											borderColor: '#F1F1F1',
											borderRadius: 25,
											justifyContent: 'center',
											alignItems: 'flex-end',
											paddingHorizontal: getResponsiveWidth(2),
										}}
									>
										<View
											style={{
												height: getResponsiveHeight(8),
												width: getResponsiveWidth(8),
												backgroundColor: '#F1F1F1',
												borderWidth: 2,
												borderColor: '#F1F1F1',
												borderRadius: 25,
											}}
										/>
									</TouchableOpacity>
								</View>
								{
									listRef.current && listRef.current.seperators.flatMap((element, idx) => {
										if (element.value.subID) {
											return []
										}
										return [<Seperator element={element} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} />]
									})
								}
							</View>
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
					{!isStatic && <View
						style={{
							opacity: 0,
							position: 'relative',
							zIndex: -1,
							height: totalHeight,
						}}
					/>}
					<View 
						style={{
							height: getResponsiveHeight(50)
						}}
					/>
				</Pressable>
			</ScrollView>

			{isStatic ? (
				<View style={{
					backgroundColor: '#1e1e1e',
					borderTopRightRadius: 10,
					borderTopLeftRadius: 10,
					paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
				}}>
					<Text style={{
						...styles.italic,
						fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13.5),
						marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(28),
						marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
					}}>
						Preview Mode (toggle to reorder above)
					</Text>
				</View>
			)
			: (
				<View style={{
					backgroundColor: '#1e1e1e',
					borderTopRightRadius: 10,
					borderTopLeftRadius: 10,
					paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
				}}>
					<Text style={{
						...styles.italic,
						fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13.5),
						marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(28),
						marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
					}}>
						Reorder Mode (toggle to preview above)
					</Text>
				</View>
			)}
			{showAssignConditional &&
				<AssignConditional useCanvasHelpers={useCanvasHelpers} useCreateHelpers={useCreateHelpers} usePreviewHelpers={helpers} />
			}

		</GestureHandlerRootView>
	)
}

export default Preview;
