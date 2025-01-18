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

const Page = ({useCanvasHelpers}) => {
	const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
 	} = useUniversalState()

	const {
		setShowComponentsSlideup,
		setShowPageSlideup,
		pageTab, setPageTab,
		setShowPageControl,
		pagePreviews,
		selectedPage, setSelectedPage,




    handleAddPage,
		handleDuplicatePage,
		handleDeletePage,



		styles,
	} = useCanvasHelpers
	

	return (
		<SlideUp
			toggler={() => setShowPageControl(false)} 
			zIndex={25}
			padding={true}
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
					onPress={() => setShowPageControl(false)}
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
											onPress={() => setSelectedPage(idx)}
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

		</SlideUp>
	)
}

export default Page	