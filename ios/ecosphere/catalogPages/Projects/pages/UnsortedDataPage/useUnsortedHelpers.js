import { useEffect, useState } from "react";
import { useUniversalState } from "../../../../../Context";
import { useDispatch } from "react-redux";
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice";

const useUnsortedHelpers = (useCatalogHelpers) => {

	//CONTEXT VALUES
	
	const dispatch = useDispatch();

	// STATE VALUES
	
	const [showSelectorTab, setShowSelectorTab] = useState(false);
	const [selectedItems, setSelectedItems] = useState([]);
	const [deletingSelectedItems, setDeletingSelectedItems] = useState(false);
	const [showDropdown, setShowDropdown] = useState(false);



	// HANDLERS

	const handleMoveItems = () => {
		
	}


	return {
		showSelectorTab, setShowSelectorTab,
		selectedItems, setSelectedItems,
		deletingSelectedItems, setDeletingSelectedItems,
		showDropdown, setShowDropdown,

	}
}

export default useUnsortedHelpers;