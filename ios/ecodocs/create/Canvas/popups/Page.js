import { TouchableOpacity, View, Text, Touchable } from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import EcoBLPN from "../../../assets/icons/EcoBLPN.svg"
import EcoBMPN from "../../../assets/icons/EcoBMPN.svg"
import EcoBRPN from "../../../assets/icons/EcoBRPN.svg"
import EcoTLPN from "../../../assets/icons/EcoTLPN.svg"
import EcoTMPN from "../../../assets/icons/EcoTMPN.svg"
import EcoTRPN from "../../../assets/icons/EcoTRPN.svg"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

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



		styles,
	} = useCanvasHelpers
	

	return (
		<SlideUp
		toggler={() => setShowPageSlideup(false)} 
		zIndex={25}
		>
			<View style={{
				marginTop: getResponsiveHeight(20),
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				<View style={{
					flexDirection: 'row',
					justifyContent: 'space-between',
				}}>
					<TouchableOpacity 
						onPress={() => {setShowPageSlideup(false); setShowComponentsSlideup(true)}}
						style={{
							borderBottomWidth: 0.5,
							paddingBottom: getResponsiveHeight(12),
							borderBottomColor: 'rgba(204,204,204,0.55)',
							width: getResponsiveWidth(171),
							alignItems: 'center',
						}}
					>
						<Text style={{
							fontSize: getResponsiveHeight(15),
							...styles.grayText,
						}}>
							Components
						</Text>
					</TouchableOpacity>

					<TouchableOpacity
						style={{
							borderBottomWidth: 1.15,
							paddingBottom: getResponsiveHeight(12),
							borderBottomColor: '#ededed',
							width: getResponsiveWidth(171),
							alignItems: 'center',
						}}
					>
						<Text style={{
							...styles.semiBold,
							fontSize: getResponsiveHeight(15),
						}}>
							Page
						</Text>
					</TouchableOpacity>
				</View>

				<TouchableOpacity
					onPress={() => setPageTab(0)}
					style={{
						justifyContent: 'space-between',
						alignItems: 'center',
						borderBottomWidth: 0.5,
						borderBottomColor: 'rgba(204,204,204,0.55)',
						paddingVertical: getResponsiveHeight(20),
						flexDirection: 'row',
					}}
				>
					<Text style={{
						...styles.regular,
						fontSize: getResponsiveHeight(14.5),
					}}>
						Header
					</Text>
					<EcoBackArrow 
						width={getResponsiveWidth(16)}
						height={getResponsiveHeight(12)}
						strokewidth={1.5}
						style={{
							transform: [{ rotate: '180deg' }] // Rotate 45 degrees
						}}
					/>
				</TouchableOpacity>

				<TouchableOpacity
					onPress={() => setPageTab(1)}
					style={{
						justifyContent: 'space-between',
						alignItems: 'center',
						borderBottomWidth: 0.5,
						borderBottomColor: 'rgba(204,204,204,0.55)',
						paddingVertical: getResponsiveHeight(20),
						flexDirection: 'row',
					}}
				>
					<Text style={{
						...styles.regular,
						fontSize: getResponsiveHeight(14.5),
					}}>
						Page Number
					</Text>
					<EcoBackArrow 
						width={getResponsiveWidth(16)}
						height={getResponsiveHeight(12)}
						strokewidth={1.5}
						style={{
							transform: [{ rotate: '180deg' }] // Rotate 45 degrees
						}}
					/>
				</TouchableOpacity>

				<TouchableOpacity
					style={{
						justifyContent: 'space-between',
						alignItems: 'center',
						borderBottomWidth: 0.5,
						borderBottomColor: 'rgba(204,204,204,0.55)',
						paddingVertical: getResponsiveHeight(20),
						flexDirection: 'row',
						marginBottom: getResponsiveHeight(40),
					}}
				>
					<Text style={{
						...styles.regular,
						fontSize: getResponsiveHeight(14.5),
					}}>
						Footer
					</Text>
					<EcoBackArrow 
						width={getResponsiveWidth(16)}
						height={getResponsiveHeight(12)}
						strokewidth={1.5}
						style={{
							transform: [{ rotate: '180deg' }]
						}}
					/>
				</TouchableOpacity>
			</View>

			{pageTab === 0 && 
				<View style={{height: deviceHeight, width: deviceWidth}}>
					<SlideUp zIndex={35}>
						<View 
							style={{
								paddingHorizontal: getResponsiveWidth(16),
							}}>
							<View style={{
								flexDirection: 'row',
								alignItems: 'center',
								borderBottomColor: '#5a5a5a',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(16),
								marginTop: getResponsiveHeight(24),
							}}>
								<TouchableOpacity onPress={() => setPageTab(null)}>
									<EcoBackArrow 
										width={getResponsiveWidth(12)} 
										height={getResponsiveHeight(16)}
									/>
								</TouchableOpacity>
								<Text style={{
									...styles.semiBold,
									fontFamily: 'Poppins-Medium',
									fontSize: getResponsiveHeight(16),
									marginLeft: getResponsiveWidth(20),
								}}>
									Header
								</Text>
							</View>

							<TouchableOpacity style={{
								borderBottomColor: 'rgba(204,204,204,0.55)',
								borderBottomWidth: 0.5,
								paddingVertical: getResponsiveHeight(20),
							}}>
								<Text style={{
									fontFamily: 'Inter-Regular',
									fontSize: getResponsiveHeight(20),
									color: '#f1f1f1',
								}}>
									Header 1
								</Text>
							</TouchableOpacity>

							<TouchableOpacity style={{
								borderBottomColor: 'rgba(204,204,204,0.55)',
								borderBottomWidth: 0.5,
								paddingVertical: getResponsiveHeight(20),
							}}>
								<Text style={{
									fontFamily: 'Inter-Regular',
									fontSize: getResponsiveHeight(16),
									color: '#f1f1f1',
								}}>
									Header 2
								</Text>
							</TouchableOpacity>

							<TouchableOpacity style={{
								borderBottomColor: 'rgba(204,204,204,0.55)',
								borderBottomWidth: 0.5,
								paddingVertical: getResponsiveHeight(20),
							}}>
								<Text style={{
									fontFamily: 'Inter-Regular',
									fontSize: getResponsiveHeight(14),
									color: '#f1f1f1',
								}}>
									Header 3
								</Text>
							</TouchableOpacity>

							<TouchableOpacity style={{
								borderBottomColor: 'rgba(204,204,204,0.55)',
								borderBottomWidth: 0.5,
								paddingVertical: getResponsiveHeight(20),
							}}>
								<Text style={{
									fontFamily: 'Inter-Regular',
									fontSize: getResponsiveHeight(12),
									color: '#f1f1f1',
								}}>
									Header 4
								</Text>
							</TouchableOpacity>

							<TouchableOpacity style={{
								borderBottomColor: 'rgba(204,204,204,0.55)',
								borderBottomWidth: 0.5,
								paddingVertical: getResponsiveHeight(20),
								marginBottom: getResponsiveHeight(40),
							}}>
								<Text style={{
									fontFamily: 'Inter-Regular',
									fontSize: getResponsiveHeight(11),
									color: '#f1f1f1',
								}}>
									Header 5
								</Text>
							</TouchableOpacity>
						</View>
					</SlideUp>
				</View>
			}

			{pageTab === 1 &&
				<View style={{height: deviceHeight, width: deviceWidth}}>
					<SlideUp zIndex={35}>
						<View 
							style={{
								paddingHorizontal: getResponsiveWidth(16),
						}}>
														<View style={{
								flexDirection: 'row',
								alignItems: 'center',
								borderBottomColor: '#5a5a5a',
								borderBottomWidth: 1,
								paddingBottom: getResponsiveHeight(16),
								marginTop: getResponsiveHeight(24),
							}}>
								<TouchableOpacity onPress={() => setPageTab(null)}>
									<EcoBackArrow 
										width={getResponsiveWidth(12)} 
										height={getResponsiveHeight(16)}
									/>
								</TouchableOpacity>
								<Text style={{
									...styles.semiBold,
									fontFamily: 'Poppins-Medium',
									fontSize: getResponsiveHeight(16),
									marginLeft: getResponsiveWidth(20),
								}}>
									Page Number
								</Text>
							</View>

							<View style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								paddingHorizontal: getResponsiveWidth(16),
								marginTop: getResponsiveHeight(32),
							}}>
								<TouchableOpacity>
									<EcoTLPN />
								</TouchableOpacity>

								<TouchableOpacity>
									<EcoTMPN />
								</TouchableOpacity>

								<TouchableOpacity>
									<EcoTRPN />
								</TouchableOpacity>
							</View>

							<View style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								paddingHorizontal: getResponsiveWidth(16),
								marginTop: getResponsiveHeight(44),
								marginBottom: getResponsiveHeight(68),
							}}>
								<TouchableOpacity>
									<EcoBLPN />
								</TouchableOpacity>

								<TouchableOpacity>
									<EcoBMPN />
								</TouchableOpacity>

								<TouchableOpacity>
									<EcoBRPN />
								</TouchableOpacity>
							</View>

							

						</View>

					</SlideUp>
				</View>
			}

		</SlideUp>
	)
}

export default Page	