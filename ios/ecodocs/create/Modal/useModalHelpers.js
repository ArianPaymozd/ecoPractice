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
  const [showTags, setShowTags] = useState(false)
  const [showRename, setShowRename] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [shared, setShared] = useState('No One')
  const [versions, setVersions] = useState(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [newDocument, setNewDocument] = useState(null)

  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  const sharedWith = [
    {label: 'Everyone (Organization & Global)', value: 'Everyone'},
    {label: 'Global', value: 'Global'},
    {label: 'Organization', value: 'Organization'},
    {label: 'No One', value: 'No One'}
  ]
  
  
  
  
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
        showTags, setShowTags,
        showRename, setShowRename,
        showArchive, setShowArchive,
        shared, setShared,
        versions, setVersions,
        isFavorite, setIsFavorite,
        

        sharedWith,


        handleSelectDocument,
      }
  }
  
  export default useModalHelpers;