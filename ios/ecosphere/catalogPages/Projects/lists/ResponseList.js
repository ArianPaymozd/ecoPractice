import { ScrollView, Text, TouchableOpacity, View, } from 'react-native';
import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';

const ResponseList = ({useProjectHelpers}) => {
    const {
      setIsModalVisible,
      setModalProjectID,
      setShowMainNav,
      projectDocs
    } = useGlobalState();
    const {
      projectID,
      getResponsiveWidth,
      getResponsiveHeight,
      permissions,
      timeConverter,  
      setAppState,
      setDocID
    } = useUniversalState();
  
    const {
      showAsset,
  
      styles,
    } = useProjectHelpers;
  
  
    return projectDocs.filter((project) => showAsset(project)).map((doc, idx) => {
      return (
        <TouchableOpacity
          key={idx}
          onPress={() => {setDocID(doc.formID); setAppState(2)}}
          style={{
            width: getResponsiveWidth(358),
            height: getResponsiveHeight(150),
            backgroundColor: "rgba(90, 90, 90,0.62)",
            marginBottom: getResponsiveHeight(12),
            borderRadius: 7,
            padding: getResponsiveHeight(16),
            flexDirection: 'row',
          }}
        >
          <View 
            style={{
              width: getResponsiveWidth(91),
              height: getResponsiveHeight(111),
              backgroundColor: '#F1F1F1',
            }}
          />
          <View
            style={{
              marginLeft: getResponsiveWidth(16),
              justifyContent: 'space-between',
            }}
          >
            <View>
							<Text
								numberOfLines={2}
								style={{
									fontFamily: 'Poppins-Medium',
									color: '#f1f1f1',
									fontSize: getResponsiveHeight(13.5),
									maxWidth: getResponsiveWidth(197),
								}}
							>
								{doc.formName}
							</Text>
							<Text
							style={{
								fontFamily: 'Poppins-Medium',
								color: '#CCCCCC',
								fontSize: getResponsiveHeight(11),
								marginTop: getResponsiveHeight(4),
							}}
							>
									Submitted by {doc.userName}
							</Text>
            </View>
            <Text
              style={{
                fontFamily: 'Poppins-Medium',
                color: '#f1f1f1',
                fontSize: getResponsiveHeight(12),
              }}
            >
              Last Updated: {timeConverter(doc.lastModified / 1000).date}
            </Text>
          </View>
        </TouchableOpacity>
      );
    })
  };
  
  
  export default ResponseList;
  