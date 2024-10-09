import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";

const useDocHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    orgCode,
    forms, setForms,
    setPopupMsgState,
    setClearPopupState,
  } = useUniversalState()
  const {
    docInfo, setDocInfo
  } = useGlobalState()

  const {
    setShowCanvas,
    setShowTemplatePage,
  } = useCreateHelpers

  const {
    createForm,
    getTemplates,
    updateForm
  } = useFetchHelpers()
  
  
  
  
  // STATE VALUES
  const [showFilterTags, setShowFilterTags] = useState(false)

  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS

  
  
  
      return {
        showFilterTags, setShowFilterTags,
      }
  }
  
  export default useDocHelpers;