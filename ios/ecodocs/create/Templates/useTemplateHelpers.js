import { useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';

const useTemplateHelpers = () => {

  // CONTEXT VALUES
  
  
  
  
  // STATE VALUES
  const [showTypeSelection, setShowTypeSelection] = useState(true)
  const [showDocUpload, setShowDocUpload] = useState(false)
  const [showTemplateList, setShowTemplateList] = useState(false)
  const [showBlankTemplate, setShowBlankTemplate] = useState(false)
  const [showConfirmTemplate, setShowConfirmTemplate] = useState(false)
  const [uploadDocInfo, setShowDocUploadInfo] = useState(null)
  const [globalTemplates, setGlobalTemplates] = useState(null)
  const [orgTemplates, setOrgTemplates] = useState(null)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [searchingTemplates, setSearchingTemplates] = useState(false)
  const [templateSearchValue, setTemplateSearchValue] = useState('')
  const [newDocName, setNewDocName] = useState('')
  const [newDocInfo, setNewDocInfo] = useState(null)

  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
    const handleSelectDocument = async() => {
      const doc = await DocumentPicker.getDocumentAsync()
      setNewDocInfo(doc)
    }


    const styles = StyleSheet.create({
      whiteBorder: {
        borderColor: '#cccccc', 
        borderRadius: 9, 
        borderWidth: 1.5
      },

      whiteText: {
        fontFamily: 'Poppins-Medium',
        color: '#cccccc',
      },

    })
  
  
  
      return {
        showTypeSelection, setShowTypeSelection,
        showDocUpload, setShowDocUpload,
        showTemplateList, setShowTemplateList,
        showBlankTemplate, setShowBlankTemplate,
        showConfirmTemplate, setShowConfirmTemplate,
        newDocName, setNewDocName,



        handleSelectDocument,


        styles,
      }
  }
  
  export default useTemplateHelpers;