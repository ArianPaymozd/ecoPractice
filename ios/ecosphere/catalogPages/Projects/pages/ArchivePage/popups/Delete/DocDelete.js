import { Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../../../../Context";
import EcoButton from "../../../../../../../ecoUI/EcoButton";


const DocDelete = ({ useArchiveHelpers }) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
  } = useUniversalState();

  const {
    docItems, setDocItems,
    selectedDocItem, setSelectedDocItem,
    restoringDocItem, setRestoringDocItem,
    deletingDocItem, setDeletingDocItem,
    deletingAllDocItems, setDeletingAllDocItems,
    showDocOptions, setShowDocOptions,
    showDocPreview, setShowDocPreview,


    handleDeleteDocItem,
    handleRestoreDocItem,


  } = useArchiveHelpers;

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        height: deviceHeight,
        width: deviceWidth,
        zIndex: 20,
        backgroundColor: 'rgba(0,0,0,0.83)',
        paddingHorizontal: getResponsiveWidth(16),
      }}
    >
      <View
        style={{
          marginTop: getResponsiveHeight(299),
          backgroundColor: '#1E1E1E',
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(16),
            color: '#F1F1F1',
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          Delete Form
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(13),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Are you sure you want to delete {selectedDocItem.formName}? This action is irreversible and will permanently delete its contents.
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <EcoButton 
            subtext={'Cancel'}
            borderColor='#707070'
            border={true}
            onPress={() => { setDeletingDocItem(false); setShowDocOptions(true) }}
          />
          <EcoButton 
            subtext={'Delete'}
            color={'#cf6679'}
            onPress={() => {
              handleDeleteDocItem();
              setShowDocPreview(false);
            }}
          />
        </View>
      </View>
    </View>
  )
}

export default DocDelete;