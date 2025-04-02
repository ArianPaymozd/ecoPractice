import { Image, ScrollView, Pressable, Text, Touchable, TouchableOpacity, View, TextInput } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import { useGlobalState } from "../../../Context";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import CalendarPicker from "react-native-calendar-picker";
import SlideUp from "../../../../universalComponents/SlideUp";
import SvgButton from "../../../../ecoUI/SvgButton";
import EcoButton from "../../../../ecoUI/EcoButton";
import Popup from "../../../../ecoUI/Popup";
import Reassign from "../popups/Reassign";
import Picker from "../../../../universalComponents/Picker";
import { closeAssign, openReassign, openFocus, closeFocus, openAssignPopup, openVersionSelection, closeVersionSelection, replaceAssignList, replaceAssigneeSearch } from "../../../slices/docsDataSlice";
import { useDispatch } from "react-redux";
import EcoCameraModeAlbum from "../../../assets/icons/EcoCameraModeAlbum.svg";
import EcoClear from "../../../assets/icons/EcoClear.svg";
import EcoX from "../../../assets/icons/EcoX.svg";



const NewAssign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    roles,
    surveys,
    timeConverter,
    isTablet,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
  } = useUniversalState()

  const {
    docInfo,
    setShowModal,
		selectedVersion,
		showVersionSelection,
		assignList,
		assigneeSearch,
		isFocused,
		filteredAssignees,

   } = useGlobalState()

  
  const {
    modalDoc,
    setShowAssignDocument,
    assignmentStatus, setAssignmentStatus,  
    showDatePicker, setShowDatePicker,
    assignDueDate, setAssignDueDate,
    showReassign, setShowReassign,
    replaceSurveyID, setReplaceSurveyID,
    replaceRole, setReplaceRole,
		modalVersions, setModalVersions,



    handleCreateSurvey,
    handleSetSurveyDate,
		handleAssignList,
		handleRemoveAssignee,
		handleAssigneeSearch,


    styles,
  } = useModalHelpers

	const dispatch = useDispatch()

  return (
		<View style={{
			height: deviceHeight,
			width: deviceWidth,
			position: 'absolute',
			top: 0,
			left: 0,
			backgroundColor: '#1E1E1E',
			zIndex: 30,
			paddingHorizontal: getResponsiveWidth(16),
		}}>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
				marginTop: getResponsiveHeight(52),
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(15),
					fontFamily: 'Poppins-Medium',
					color: '#f1f1f1',
				}}>
					Assign
				</Text>

				<TouchableOpacity 
					onPress={() => dispatch(openVersionSelection())}
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						alignItems: 'center',
					}}
				>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						fontFamily: 'Poppins-Regular',
						color: '#f1f1f1',
						marginRight: getResponsiveWidth(8),
					}}>
						Ver: {timeConverter(modalDoc.lastModified).date} {timeConverter(modalDoc.lastModified).time}
					</Text>
					
					<EcoBackArrow 
						width={getResponsiveWidth(8)}
						height={getResponsiveHeight(10)}
						transform={[{rotate: '270deg'}]}
					/>
				</TouchableOpacity>

			</View>

			<View style={{
				borderWidth: 1.5,
				borderColor: '#5d5d5d',
				borderRadius: 2,
				padding: getResponsiveHeight(8),
				marginTop: getResponsiveHeight(20),
				flexDirection: 'row',
				//justifyContent: 'space-between',
				alignItems: 'center',
				flexWrap: 'wrap',
			}}>
			{assignList.length > 0 ? (
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					{assignList.map((assignee, index) => {
						const [firstName, surname] = assignee.name.split(' ');
						const formattedName = `${firstName} ${surname ? surname.charAt(0).toUpperCase() + '.' : ''}`;

						return (
							<View key={index} style={{
								borderRadius: 2,
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								paddingHorizontal: getResponsiveWidth(12),
								paddingVertical: getResponsiveHeight(5),
								backgroundColor: '#3f3f3f',
								marginRight: getResponsiveWidth(12),
							}}>
								<Text style={{
									color: '#f1f1f1',
									fontSize: getResponsiveHeight(14),
									fontFamily: 'Lato-Regular',
									marginRight: getResponsiveWidth(12),
								}}>
									{formattedName}
								</Text>
								<SvgButton onPress={() => handleRemoveAssignee(assignee)}>
									<EcoX 
										width={getResponsiveWidth(12)}
										height={getResponsiveHeight(12)}
									/>
								</SvgButton>
							</View>
						);
					})}
					<TextInput 
						keyboardAppearance="dark"
						style={{
							flex: 1, 
							fontFamily: 'Lato-Regular',
							fontSize: getResponsiveHeight(14),
							color: '#f1f1f1',
						}}
						value={assigneeSearch}
						onChangeText={handleAssigneeSearch}
						onFocus={() => dispatch(openFocus())}
						onBlur={() => dispatch(closeFocus())}
					/>
					{isFocused || assigneeSearch.length > 0 ?
						<SvgButton 
							onPress={() => dispatch(replaceAssigneeSearch(''))}
						>
							<EcoClear />
						</SvgButton>
					: assignList.length > 0 ?
						<TouchableOpacity
							onPress={() => dispatch(replaceAssignList([]))}
						>
							<Text style={{
								color: '#93DDFF',
								fontSize: getResponsiveHeight(14),
								fontFamily: 'Poppins-Medium',
							}}>
								Clear
							</Text>
						</TouchableOpacity> : null
					}
				</View>
			) : 
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					<TextInput 
						keyboardAppearance="dark"
						style={{
							flex: 1, 
							fontFamily: 'Lato-Regular',
							fontSize: getResponsiveHeight(14),
							color: '#f1f1f1',
							marginLeft: getResponsiveWidth(5),
						}}
						value={assigneeSearch}
						onChangeText={handleAssigneeSearch}
						onFocus={() => dispatch(openFocus())}
						onBlur={() => dispatch(closeFocus())}
						placeholder="Search for assignee"
						placeholderTextColor='#7c7c7c'
						placeholderStyle='Lato-Regular'
					/>

					{isFocused || assigneeSearch.length > 0 ?
						<SvgButton 
							onPress={() => dispatch(replaceAssigneeSearch(''))}
						>
							<EcoClear />
						</SvgButton>
						: null
					}
				</View>
			}
			</View>

			<View>
				<ScrollView 
					showsVerticalScrollIndicator={true}
					indicatorStyle="white"
					style={{
						marginTop: getResponsiveHeight(16),
						height: getResponsiveHeight(617),
					}}
				>
					<Pressable>
						{assigneeSearch.length === 0 ?
							roles.map((role, index) => {

								//const curSurvey = surveys.find(survey => survey.userEmail === role.email && survey.formID === modalDoc.formID && survey.versionID === modalDoc.currentVersion)
								let curSurvey = surveys.filter(survey => survey.userEmail === role.email && survey.formID === modalDoc.formID && survey.versionID === modalDoc.currentVersion)
								curSurvey = curSurvey[curSurvey.length - 1]
								const inAssignList = assignList.some(assign => assign === role)

								return <View style={{
									borderBottomWidth: 1,
									borderBottomColor: 'rgba(204,204,204,0.24)',
								}}>
									<View style={{
										flexDirection: 'row',
										justifyContent: 'space-between',
										alignItems: 'center',
										paddingVertical: getResponsiveHeight(12),
									}}>
										<View style={{
											flexDirection: 'row',
											alignItems: 'center',
										}}>
											{role.pfp ?
												<Image 
													source={{uri: role.pfp}}
													style={{
														borderRadius: 9999,
														width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
														height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													}}
												/>
												:
												<View style={{
													borderRadius: 9999,
													width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
													height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													backgroundColor: '#4b4b4b',
													alignItems: 'center',
													justifyContent: 'center',
												}}>
													<EcoCameraModeAlbum 
														width={getResponsiveWidth(14)}
														height={getResponsiveHeight(14)}
														stroke={'#cccccc'}
													/>
												</View>
											}
											<View style={{
												flexDirection: 'column',
												justifyContent: 'center',
												marginLeft: getResponsiveWidth(14),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(13),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
												}}>
													{role.name}
												</Text>

												{curSurvey !== undefined && Date.now()/1000 < curSurvey.dueOn && !curSurvey.completed &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#b1b1b1',
														fontFamily: 'Poppins-Italic',
														maxWidth: getResponsiveWidth(210),
													}}>
														In progress, previously assigned. Due {timeConverter(curSurvey.dueOn).date}
													</Text>
												}

												{console.log('assign', assignDueDate)}
												{console.log('date', Date.now()/1000)}
												{console.log('currrr', curSurvey)}

												{curSurvey !== undefined && !curSurvey.completed && Date.now()/1000 > curSurvey.dueOn &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#CF6679',
														fontFamily: 'Poppins-Italic',
													}}>
														Past due, incomplete
													</Text>
												}

												{curSurvey !== undefined && curSurvey.completed &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#b1b1b1',
														fontFamily: 'Poppins-Italic',
													}}>
														Completed: {timeConverter(curSurvey.completedOn).date}
													</Text>
												}

											</View>
										</View>
										{curSurvey !== undefined && Date.now()/1000 > curSurvey.dueOn && !curSurvey.completed && !inAssignList||
											curSurvey !== undefined && curSurvey.completed && !inAssignList ||
											curSurvey !== undefined && !curSurvey.completed && Date.now()/1000 < curSurvey.dueOn && !inAssignList ?
											<TouchableOpacity onPress={() => {
												setReplaceSurveyID(curSurvey.surveyID); 
												setReplaceRole(role); 
												dispatch(openReassign())}
											}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#76B1CC',
												}}>
													Reassign
												</Text>
											</TouchableOpacity>
											: inAssignList ?
											<TouchableOpacity
												onPress={() => handleAssignList(role)}	
											>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Italic',
													color: '#c0c0c0',
												}}>
													Unassign
												</Text>
												{/* i think ima do an assign list then loop through assign handler */}
											</TouchableOpacity>
											:
											<TouchableOpacity
												onPress={() => {
													handleAssignList(role);
													dispatch(replaceAssigneeSearch(''));
												}}
											>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#76B1CC',
												}}>
													Assign
												</Text>
											</TouchableOpacity>
										}
									</View>
								</View>
							})
						: 
							filteredAssignees.map((role, index) => {

								const curSurvey = surveys.find(survey => survey.userEmail === role.email && survey.formID === modalDoc.formID && survey.versionID === modalDoc.currentVersion)
								const inAssignList = assignList.some(assign => assign === role)

								return <View style={{
									borderBottomWidth: 1,
									borderBottomColor: 'rgba(204,204,204,0.24)',
								}}>
									<View style={{
										flexDirection: 'row',
										justifyContent: 'space-between',
										alignItems: 'center',
										paddingVertical: getResponsiveHeight(12),
									}}>
										<View style={{
											flexDirection: 'row',
											alignItems: 'center',
										}}>
											{role.pfp ?
												<Image 
													source={{uri: role.pfp}}
													style={{
														borderRadius: 9999,
														width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
														height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													}}
												/>
												:
												<View style={{
													borderRadius: 9999,
													width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
													height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													backgroundColor: '#4b4b4b',
													alignItems: 'center',
													justifyContent: 'center',
												}}>
													<EcoCameraModeAlbum 
														width={getResponsiveWidth(14)}
														height={getResponsiveHeight(14)}
														stroke={'#cccccc'}
													/>
												</View>
											}
											<View style={{
												flexDirection: 'column',
												justifyContent: 'center',
												marginLeft: getResponsiveWidth(14),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(13),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
												}}>
													{role.name}
												</Text>

												{curSurvey !== undefined && Date.now() / 1000 < curSurvey.dueOn && !curSurvey.completed &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#CF6679',
														fontFamily: 'Poppins-Italic',
													}}>
														Previously assigned, due {timeConverter(curSurvey.dueDate).date}
													</Text>
												}

												{curSurvey !== undefined && !curSurvey.completed && Date.now()/1000 > curSurvey.dueOn &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#CF6679',
														fontFamily: 'Poppins-Italic',
													}}>
														Past due, incomplete
													</Text>
												}

												{curSurvey !== undefined && curSurvey.completed &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#b1b1b1',
														fontFamily: 'Poppins-Italic',
													}}>
														Completed: {timeConverter(curSurvey.completedOn).date}
													</Text>
												}

											</View>
										</View>
										{curSurvey !== undefined && Date.now()/1000 > curSurvey.dueOn && !curSurvey.completed ||
											curSurvey !== undefined && curSurvey.completed ||
											curSurvey !== undefined && !curSurvey.completed && Date.now()/1000 < curSurvey.dueOn ?
											<TouchableOpacity onPress={() => {
												setReplaceSurveyID(curSurvey.surveyID); 
												setReplaceRole(role); 
												dispatch(openReassign())}
											}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#76B1CC',
												}}>
													Reassign
												</Text>
											</TouchableOpacity>
											: inAssignList ?
											<TouchableOpacity
												onPress={() => handleAssignList(role)}	
											>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Italic',
													color: '#c0c0c0',
												}}>
													Unassign
												</Text>
											</TouchableOpacity>
											:
											<TouchableOpacity
												onPress={() => {
													handleAssignList(role);
													dispatch(replaceAssigneeSearch(''))
												}}
											>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#76B1CC',
												}}>
													Assign
												</Text>
											</TouchableOpacity>
										}
									</View>
								</View>
							})
						
						}
						
					</Pressable>
				</ScrollView>
			</View>

			<View style={{
				position: 'absolute',
				bottom: 32,
				left: 0,
				width: deviceWidth,
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				<View style={{
					flexDirection: 'row',
					justifyContent: 'space-between',
				}}>
					<EcoButton 
						subtext={'Cancel'}
						borderColor='#707070'
						border={true}
						width={171}
						borderRadius={4}
						paddingVertical={6}
						onPress={() => {
							dispatch(closeVersionSelection());
							dispatch(closeAssign())
							setShowModal(false);
							dispatch(replaceAssignList([]));
						}}
					/>
					<EcoButton 
						subtext={'Next'}
						color={assignList.length ? '#76B1CC' : '#3f3f3f'}
						textColor={assignList.length ? '#f1f1f1' : '#727272'}
						width={171}
						borderRadius={4}
						paddingVertical={6}
						onPress={() => {
							handleSetSurveyDate(Date.now());
							dispatch(openAssignPopup());
						}}
						disabled={assignList.length === 0}
					/>
				</View>
			</View>

		</View>
	)
}

export default NewAssign