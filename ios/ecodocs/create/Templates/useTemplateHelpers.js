import { useState } from "react";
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
  
  
  
      return {
        showTypeSelection, setShowTypeSelection,
        showDocUpload, setShowDocUpload,
        showTemplateList, setShowTemplateList,
        showBlankTemplate, setShowBlankTemplate,
        showConfirmTemplate, setShowConfirmTemplate,
        newDocName, setNewDocName,



        handleSelectDocument
      }
  }
  
  export default useTemplateHelpers;