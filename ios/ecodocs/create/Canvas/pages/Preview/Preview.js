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
import WildlifePlantSearch from "../../../../consume/pages/WildlifePlantSearch/WildlifePlantSearch";

import Radio from "../../../../global/elements/Radio"
import Checkbox from "../../../../global/elements/Checkbox"
import Drawing from "../../../../global/elements/Drawing"
import Date from "../../../../global/elements/Date"
import LongitudeLatitude from "../../../../global/elements/LongitudeLatitude"
import Timestamp from "../../../../global/elements/Timestamp"
import Temperature from "../../../../global/elements/Temperature"
import Precipitation from "../../../../global/elements/Precipitation"
import WindSpeed from "../../../../global/elements/WindSpeed"
import WindDirection from "../../../../global/elements/WindDirection"
import WildlifeSearch from "../../../../global/elements/WildlifeSearch"
import Slider from "../../../../global/elements/Slider/Slider"
import Address from "../../../../global/elements/Address"
import Map from "../../../../global/elements/Map"
// import PlantSearch from "../../../../global/elements/PlantSearch"
import Signature from "../../../../global/elements/Signature"
import ConsumerImage from "../../../../global/elements/ConsumerImage"
import MultiLineTextInput from "../../../../global/elements/MultiLineTextInput"
import ImageComponent from "../../../../global/elements/Image"

const Preview = ({ useCanvasHelpers, useCreateHelpers }) => {
	const {
		deviceHeight,
		deviceWidth,
		getResponsiveHeight,
		getResponsiveWidth,
		setPopupMsgState,
		setClearPopupState,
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
		showWildlifeSearch, setShowWildlifeSearch,
		checkedItems,
		handleCheckboxPress,

		listRef,
		listDisplayRef,
		drag,


		handleRedo,
		handleUndo,
		handleSubmit,
		handleBack,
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
					onPress={() => handleBack()}>
					<EcoX />
				</TouchableOpacity>

				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					<TouchableOpacity
						onPress={() => setIsStatic(!isStatic)}
						style={{
							borderRadius: 50,
							width: getResponsiveWidth(28),
							height: getResponsiveHeight(16),
							marginRight: getResponsiveWidth(24),
							paddingHorizontal: getResponsiveWidth(2),
							justifyContent: 'center',
							alignItems: isStatic ? 'flex-start' : 'flex-end',
							borderWidth: 2,
							borderColor: isStatic ? '#F1F1F1' : '#76B1CC',
							backgroundColor: isStatic ? 'transparent' : '#76B1CC',
						}}
					>
						<View
							style={{
								height: getResponsiveHeight(8),
								width: getResponsiveWidth(8),
								borderRadius: 50,
								borderWidth: 2,
								borderColor: "#F1F1F1",
								backgroundColor: isStatic ? 'transparent' : '#F1F1F1',
							}}
						/>
					</TouchableOpacity>
					<TouchableOpacity
						style={{ marginRight: getResponsiveWidth(24) }}
						onPress={() => handleUndo()}
					>
						<EcoUndo />
					</TouchableOpacity>

					<TouchableOpacity
						style={{ marginRight: getResponsiveWidth(24) }}
						onPress={() => handleRedo()}
					>
						<EcoRedo />
					</TouchableOpacity>

					<TouchableOpacity
						onPress={() => handleSubmit()}
					>
						<Text
							style={{
								fontFamily: 'Poppins-SemiBold',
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
				{isStatic
					? "This is what your teammates will see. Double check that questions and answers are ordered correctly. Toggle option above to rearrange and reorder questions."
					: "Double check that questions and answers are paired correctly. Drag, drop, or reorder questions/answers to rearrange them. Toggle option above."
				}
			</Text>

			<ScrollView style={{
				backgroundColor: '#f1f1f1',
				height: getResponsiveHeight(666),
				paddingHorizontal: getResponsiveWidth(16),
				paddingTop: getResponsiveHeight(16),
			}}>
				{
					!isStatic &&
					<GestureDetector gesture={drag}>
						<Pressable>
							{/* <Animateditem data={listDisplayRef.current.head} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} /> */}
							{
								display && display.flatMap((element, idx) => {
									return [<Animateditem element={element} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} idx={idx} />]
								})
							}
							{/* {
								displaySeperators && displaySeperators.flatMap((element, idx) => {
									return [<Seperator element={element} useCanvasHelpers={useCanvasHelpers} usePreviewHelpers={helpers} idx={idx} />]
								})
							} */}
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
				{!isStatic && <View
					style={{
						opacity: 0,
						position: 'relative',
						zIndex: -1
					}}
				>
					{
						display && display.flatMap((element, idx) => {
							return [<>
								{element.elementType === "text" && <TextComponent element={element} />}
								{element.elementType === "singleLineText" && <SingleLineInput element={element}  />}
								{element.elementType === "checkBox" && <Checkbox element={element}  />}
								{element.elementType === "drawing" && <Drawing element={element}  />}
								{element.elementType === 'image' && <ImageComponent element={element} />}
								{element.elementType === 'radio' && <Radio element={element} />}  
								{element.elementType === "slider" && <Slider element={element} />}
								{element.elementType === "longitudeLatitude" && <LongitudeLatitude element={element} />}
								{element.elementType === "timestamp" && <Timestamp element={element} />}
								{element.elementType === "date" && <Date element={element} />}
								{element.elementType === 'temperature' && <Temperature element={element} />}
								{element.elementType === 'windSpeed' && <WindSpeed element={element} />}
								{element.elementType === 'windDirection' && <WindDirection element={element} />}
								{element.elementType === 'precipitation' && <Precipitation element={element} />}
								{element.elementType === 'address' && <Address element={element} />}
								{element.elementType === 'map' && <Map element={element} />}
								{element.elementType === 'wildlifeSearch' && <WildlifeSearch element={element} checkedItems={checkedItems} onPress={() => {setShowWildlifeSearch(true)}} />}
								{/* {element.elementType === 'plantSearch' && <PlantSearch element={element} />} */}
								{element.elementType === 'signature' && <Signature element={element} />}
								{element.elementType === 'consumerImage' && <ConsumerImage element={element} />}
								{element.elementType === 'multiLineText' && <MultiLineTextInput element={element} />}

							</>]
						})
					}
				</View>}
				<View 
					style={{
						height: getResponsiveHeight(20)
					}}
				/>
			</ScrollView>

			{isStatic && (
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
			)}

			{showWildlifeSearch && (
				<WildlifePlantSearch
					onClose={() => setShowWildlifeSearch(false)}
					checkedItems={checkedItems}
					handleCheckboxPress={handleCheckboxPress}
				/>
			)}

		</GestureHandlerRootView>
	)
}

export default Preview;
