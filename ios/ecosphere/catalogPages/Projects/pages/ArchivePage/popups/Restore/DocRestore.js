import { Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../../../../Context";


const DocRestore = ({ useArchiveHelpers }) => {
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
          marginTop: getResponsiveHeight(309),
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
          Restore Form
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(13),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Medium',
          }}
        >
          Restore {selectedDocItem.formName} from the archive to access its contents.
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: getResponsiveHeight(52),
          }}
        >
          <TouchableOpacity
            style={{
              borderColor: '#5D5D5D',
              borderWidth: 1,
              borderRadius: 29,
              height: getResponsiveHeight(45),
              width: getResponsiveWidth(155),
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => { setRestoringDocItem(false); setShowDocOptions(true) }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                color: '#F1F1F1',
                fontFamily: 'Poppins-Bold',
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: '#76B1CC',
              borderWidth: 1,
              borderRadius: 29,
              height: getResponsiveHeight(45),
              width: getResponsiveWidth(155),
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {
              handleRestoreDocItem();
              setShowDocPreview(false);
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(14),
                color: '#F1F1F1',
                fontFamily: 'Poppins-Bold',
              }}
            >
              Restore
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default DocRestore;