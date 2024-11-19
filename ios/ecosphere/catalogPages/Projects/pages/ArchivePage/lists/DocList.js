import { Text, TouchableOpacity, View , Image} from "react-native";
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import EcoContinue from '../../../../../assets/icons/EcoContinue.svg';
import { useUniversalState } from "../../../../../../Context";

const DocList = ({useArchiveHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
    projects
  } = useUniversalState();


  const {
    showProjectOptions, setShowProjectOptions,
    selectedProject, setSelectedProject,
    restoringProject, setRestoringProject,
    deletingProject, setDeletingProject,
    archiveState, setArchiveState,
    showDropdown, setShowDropdown,
		docItems, setDocItems,
		selectedDocItem, setSelectedDocItem,
    restoringDocItem, setRestoringDocItem,
    deletingDocItem, setDeletingDocItem,
    deletingAllDocItems, setDeletingAllDocItems,
		showDocOptions, setShowDocOptions,
		showDocPreview, setShowDocPreview,



    handleFillList

  } = useArchiveHelpers;

  
  return (
    <>
      {
				docItems.map((doc) => {
					
					return (
						<View style={{
							paddingVertical: getResponsiveHeight(16),
							flexDirection: 'row',
							justifyContent: 'space-between',
							paddingHorizontal: getResponsiveWidth(16),
							borderBottomWidth: 1,
							borderBottomColor: 'rgba(204, 204, 204, 0.24)',
						}}>
							<View style={{
								flexDirection: 'row',
							}}>

								{!doc.image && <View 
									style={{
										width: getResponsiveWidth(70),
										height: getResponsiveHeight(91),
										backgroundColor: '#F1F1F1',
										marginRight: getResponsiveWidth(16),
									}}
								/>}

								{doc.image && <Image
									style={{
										width: getResponsiveWidth(70),
										height: getResponsiveHeight(91),
										marginRight: getResponsiveWidth(16),
									}}
									source={{uri: doc.image}}
								/>}

								<View style={{
									flexDirection: 'column',
								}}>
									<Text style={{
										fontFamily: 'Poppins-SemiBold',
										fontSize: getResponsiveHeight(15),
										color: '#f1f1f1',
									}}>
										{doc.formName}
									</Text>

									<Text style={{
										fontFamily: 'Poppins',
										fontSize: getResponsiveHeight(12),
										color: '#ededed',
										marginTop: getResponsiveHeight(4),
									}}>
										{doc.projectName}
									</Text>

									<Text style={{
										fontFamily: 'Poppins-Italic',
										fontSize: getResponsiveHeight(12),
										color: '#f1f1f1',
										marginTop: getResponsiveHeight(32),
									}}>
										{Math.floor(30 - (Date.now()/1000 - doc.archivedAt) / 86400)} days remaining
									</Text>
								</View>
							</View>

							<View style={{
								flexDirection: 'column',
								justifyContent: 'space-between',
							}}>
								<TouchableOpacity
									onPress={() => {
										setSelectedDocItem(doc);
										setShowDocOptions(true);
									}}
									style={{
										width: getResponsiveWidth(40),
										height: getResponsiveHeight(40),
										alignItems: 'flex-end',
									}}
								>
									<EcoMore />
								</TouchableOpacity>

								<TouchableOpacity
									style={{
										alignItems: "flex-end",
										width: getResponsiveWidth(40),
										height: getResponsiveHeight(17),
									}}
									onPress={() => {
										setSelectedDocItem(doc);
										setShowDocPreview(true);
									}}
								>
									<EcoContinue />
								</TouchableOpacity>
							</View>
						</View>
					)
				})
      }
    </>
  );
}

export default DocList;