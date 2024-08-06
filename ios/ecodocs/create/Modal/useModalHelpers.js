import { useState } from "react"
import { useSafeAreaFrame } from "react-native-safe-area-context"
import * as DocumentPicker from 'expo-document-picker';

const useModalHelpers = () => {

  // CONTEXT VALUES
  
  
  
  
  // STATE VALUES
  const [showVersionControl, setShowVersionControl] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const [showAssignDocument, setShowAssignDocument] = useState(false)
  const [showShareTemplate, setShowShareTemplate] = useState(false)
  const [versions, setVersions] = useState(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [newDocument, setNewDocument] = useState(null)

  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleSelectDocument = async() => {
    const doc = await DocumentPicker.getDocumentAsync()
    setNewDocument(doc)
  }
  
  
  
      return {
        showVersionControl, setShowVersionControl,
        showExport, setShowExport,
        showUpload, setShowUpload,
        showAssignDocument, setShowAssignDocument,
        showShareTemplate, setShowShareTemplate,
        versions, setVersions,
        isFavorite, setIsFavorite,



        handleSelectDocument
      }
  }
  
  export default useModalHelpers;