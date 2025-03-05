import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../../../Context";
import { useDispatch } from "react-redux";
import { replaceNewUnsortedName, closeUnsortedRename } from "../../../../../slices/projectRenderSlice";
import EcoButton from "../../../../../../ecoUI/EcoButton";
import PopupInputVer from "../../../../../../ecoUI/PopupInputVer";
import useUnsortedHelpers from "../useUnsortedHelpers";



const ItemRename = ({ useProjectHelpers}) => {
	const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
  } = useUniversalState();

	const {
		selectedUnsortedItem,
		newUnsortedName, 


	} = useProjectHelpers;

  const helpers = useUnsortedHelpers(useProjectHelpers);

  const {
    handleRenameItem,
    handleSetUnsortedRename,
  } = helpers

	const dispatch = useDispatch();

	return (
		<PopupInputVer
			title = 'Rename Data'
			inputTitle = 'New Data Name *'
      value={newUnsortedName}
      onChangeText={handleSetUnsortedRename}
			placeholder={selectedUnsortedItem.stationName ? selectedUnsortedItem.stationName : selectedUnsortedItem.formName} 
		>
			<View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <EcoButton
          subtext='Cancel'
          color= '#transparent'
          border={true}
          borderColor="#707070"
					onPress = {() => dispatch(closeUnsortedRename())}
        />
        <EcoButton 
          subtext={'Rename'}
          
          onPress={async () => await handleRenameItem()}
          disabled={!newUnsortedName.length}
          color={!newUnsortedName.length ? '#3f3f3f' : '#76b1cc'}
          textColor={!newUnsortedName.length ? '#727272' : '#f1f1f1'}
        />
      </View>

		</PopupInputVer>
	)
}

export default ItemRename;