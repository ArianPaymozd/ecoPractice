import { TouchableOpacity, View, Text, Touchable, Image, Pressable, ScrollView } from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import EcoX from "../../../assets/icons/EcoX.svg"
import EcoPlus from "../../../assets/icons/EcoPlus.svg"
import EcoAddPage from "../../../assets/icons/EcoAddPage.svg"
import EcoDuplicate from "../../../assets/icons/EcoDuplicate.svg"
import EcoTrashCan from "../../../assets/icons/EcoTrashCan.svg"
import SvgButton from "../../../../ecoUI/SvgButton"
import Drawer from "../../../../ecoUI/Drawer"
import Animated, { FadeIn, FadeOut, withSpring } from "react-native-reanimated"

const Page = ({useCanvasHelpers}) => {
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
		setShowComponentsSlideup,
		setShowPageSlideup,
		pageTab, setPageTab,
		setShowPageControl,
		pagePreviews,
		selectedPage, setSelectedPage,
		canvasPage, setCanvasPage,
		showCanvasContent, setShowCanvasContent,
		areaSize,



		canvasOpacity,
		pagesY,
		lastPageY,




    handleAddPage,
		handleDuplicatePage,
		handleDeletePage,
    handleClosePageControl,



		styles,
	} = useCanvasHelpers
	

	return (
	<>
	{isTablet ?
		<Drawer
			hasTitle={false}
			toggler={() => {setShowCanvasContent(true); setShowPageControl(false) }}
		>
			<View style={{
				paddingHorizontal: getResponsiveTabletWidth(24),
			}}>
				<ScrollView
					style={{
						marginTop: getResponsiveTabletHeight(16),
						height: getResponsiveTabletHeight(950),
						overflow: 'hidden',
					}}
				>
						<Pressable
							style={{
								width: "100%",
								flexWrap: 'wrap',
								flexDirection: 'row',
							}}
						>
							{
								pagePreviews.map((page, idx) => {
									return (
										<Pressable
											onPress={() => setCanvasPage(idx)}
											style={{
												marginTop: getResponsiveTabletHeight(20),
												marginLeft: idx % 2 !== 0 ? getResponsiveTabletWidth(24) : 0,
											}}
										>
											<Image 
												source={{uri: page}}
												style={{
													width: getResponsiveTabletWidth(162),
													height: getResponsiveTabletHeight(209),
													borderWidth: canvasPage === idx ? 5 : 0,
													borderColor: '#007AFF',
												}}
											/>
											<Text
												style={{
													marginTop: getResponsiveTabletHeight(8),
													fontSize: getResponsiveTabletHeight(16),
													fontFamily: 'Poppins-Medium',
													color: '#f1f1f1',
												}}
											>
												{idx + 1}
											</Text>
										</Pressable>
									)
								})
							}
								<TouchableOpacity
									onPress={() => handleAddPage()}
									style={{
										width: getResponsiveTabletWidth(162),
										height: getResponsiveTabletHeight(209),
										marginTop: getResponsiveTabletHeight(20),
										marginLeft: pagePreviews.length % 2 !== 0 ? getResponsiveTabletWidth(24) : 0,
										backgroundColor: '#363636',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									<EcoPlus 
										width={getResponsiveTabletHeight(21)}
										height={getResponsiveTabletHeight(21)}
									/>
								</TouchableOpacity>
						</Pressable>
				</ScrollView>
				<View
					style={{
						position: 'absolute',
						bottom: getResponsiveTabletHeight(0),
						width: getResponsiveTabletWidth(396),
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<View
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							backgroundColor: '#2A2A2A',
							height: getResponsiveTabletHeight(90),
							width: getResponsiveTabletWidth(396),
							justifyContent: 'space-evenly',
							borderTopColor: 'rgba(204,204,204,0.2)',
							borderTopWidth: 0.25,
						}}
					>
						<TouchableOpacity
							style={{
								alignItems: 'center',
								justifyContent: 'center',
							}}
							hitSlop={getResponsiveHeight(10)}
							onPress={() => handleAddPage()}
						>
							<EcoAddPage 
								width={getResponsiveTabletWidth(18)}
								height={getResponsiveTabletHeight(20)}
							/>
							<Text
								style={{
									marginTop: getResponsiveTabletHeight(11),
									fontSize: getResponsiveTabletHeight(14),
									fontFamily: 'Inter-Medium',
									color: '#CCCCCC',
								}}
							>
								Add Page
							</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={{
								alignItems: 'center',
								justifyContent: 'center',
							}}
							hitSlop={getResponsiveHeight(10)}
							onPress={() => handleDuplicatePage()}
						>
							<EcoDuplicate 
								width={getResponsiveTabletHeight(21)}
								height={getResponsiveTabletHeight(21)}
							/>
							<Text
								style={{
									marginTop: getResponsiveTabletHeight(11),
									fontSize: getResponsiveTabletHeight(14),
									fontFamily: 'Inter-Medium',
									color: '#CCCCCC',
								}}
							>
								Duplicate
							</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={{
								alignItems: 'center',
								justifyContent: 'center',
							}}
							hitSlop={getResponsiveHeight(10)}
							onPress={() => handleDeletePage()}
						>
							<EcoTrashCan 
								width={getResponsiveTabletWidth(20)}
								height={getResponsiveTabletHeight(22)}
							/>
							<Text
								style={{
									marginTop: getResponsiveTabletHeight(11),
									fontSize: getResponsiveTabletHeight(14),
									fontFamily: 'Inter-Medium',
									color: '#CCCCCC',
								}}
							>
								Delete
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>	
		</Drawer>
	:
		<Animated.View
			entering={FadeIn}
			style={{
				height: deviceHeight,
				width: deviceWidth,
				position: 'absolute',
				top: 0,
				left: 0,
				zIndex: showCanvasContent ? -1 : 3,
				backgroundColor: '#1E1E1E',
				paddingHorizontal: getResponsiveWidth(16),
				paddingTop: getResponsiveHeight(30),
			}}
		>
			<View
				style={{
					height: getResponsiveHeight(800),
					width: getResponsiveWidth(390),
				}}
			>
				<SvgButton
					style={{
						marginTop: getResponsiveHeight(20),
					}}
					onPress={() => {handleClosePageControl()}}
				>
					<EcoX 
						width={getResponsiveHeight(15)}
						height={getResponsiveHeight(15)}
					/>
				</SvgButton>
				<ScrollView
					style={{
						marginTop: getResponsiveHeight(22),
						height: getResponsiveHeight(200),
						overflow: 'hidden',
					}}
				>
						<Pressable
							style={{
								width: "100%",
								flexWrap: 'wrap',
								flexDirection: 'row',
							}}
						>
							{
								pagePreviews.map((page, idx) => {
									return (
										<Pressable
											onPress={() => {
												if (selectedPage === idx) {
													setCanvasPage(idx)
													pagesY.value = -(idx * areaSize.height)
													lastPageY.value = -(idx * areaSize.height)
													handleClosePageControl()
													return
												}
												setSelectedPage(idx)
											}}
											style={{
												marginTop: getResponsiveHeight(20),
												marginLeft: idx % 2 !== 0 ? getResponsiveWidth(16) : 0,
											}}
										>
											<Image 
												source={{uri: page}}
												style={{
													width: getResponsiveWidth(171),
													height: getResponsiveHeight(221),
													borderWidth: selectedPage === idx ? 5 : 0,
													borderColor: '#007AFF',
												}}
											/>
											<Text
												style={{
													marginTop: getResponsiveHeight(12),
													fontSize: getResponsiveHeight(15),
													fontFamily: 'Poppins-Medium',
													color: '#EDEDED',
												}}
											>
												{idx + 1}
											</Text>
										</Pressable>
									)
								})
							}
								<TouchableOpacity
									onPress={() => handleAddPage()}
									style={{
										width: getResponsiveWidth(171),
										height: getResponsiveHeight(221),
										marginTop: getResponsiveHeight(20),
										marginLeft: pagePreviews.length % 2 !== 0 ? getResponsiveWidth(16) : 0,
										backgroundColor: '#363636',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									<EcoPlus 
										width={getResponsiveHeight(21)}
										height={getResponsiveHeight(21)}
									/>
								</TouchableOpacity>
						</Pressable>
				</ScrollView>
				<View
					style={{
						position: 'absolute',
						bottom: getResponsiveHeight(28),
						width: getResponsiveWidth(358),
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<View
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							backgroundColor: '#2A2A2A',
							borderRadius: 9,
							height: getResponsiveHeight(69),
							width: getResponsiveWidth(222),
							justifyContent: 'space-evenly',
						}}
					>
						<TouchableOpacity
							style={{
								alignItems: 'center',
								justifyContent: 'center',
							}}
							hitSlop={getResponsiveHeight(10)}
							onPress={() => handleAddPage()}
						>
							<EcoAddPage 
								width={getResponsiveWidth(18)}
								height={getResponsiveHeight(20)}
							/>
							<Text
								style={{
									marginTop: getResponsiveHeight(12),
									fontSize: getResponsiveHeight(12),
									fontFamily: 'Poppins-Medium',
									color: '#CCCCCC',
								}}
							>
								Add Page
							</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={{
								alignItems: 'center',
								justifyContent: 'center',
							}}
							hitSlop={getResponsiveHeight(10)}
							onPress={() => handleDuplicatePage()}
						>
							<EcoDuplicate 
								width={getResponsiveHeight(21)}
								height={getResponsiveHeight(21)}
							/>
							<Text
								style={{
									marginTop: getResponsiveHeight(12),
									fontSize: getResponsiveHeight(12),
									fontFamily: 'Poppins-Medium',
									color: '#CCCCCC',
								}}
							>
								Duplicate
							</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={{
								alignItems: 'center',
								justifyContent: 'center',
							}}
							hitSlop={getResponsiveHeight(10)}
							onPress={() => handleDeletePage()}
						>
							<EcoTrashCan 
								width={getResponsiveWidth(18)}
								height={getResponsiveHeight(20)}
							/>
							<Text
								style={{
									marginTop: getResponsiveHeight(12),
									fontSize: getResponsiveHeight(12),
									fontFamily: 'Poppins-Medium',
									color: '#CCCCCC',
								}}
							>
								Delete
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>

		</Animated.View>
	}
	</>
	)
}

export default Page	