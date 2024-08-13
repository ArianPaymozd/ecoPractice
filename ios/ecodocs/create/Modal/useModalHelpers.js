import { useState } from "react"
import {StyleSheet} from "react-native"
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
  const [exportSelection, setExportSelection] = useState(0)
  const [renamedDoc, setRenamedDoc] = useState('')
  const [showClearPopup, setShowClearPopup] = useState(false)
  const [showTagList, setShowTagList] = useState([])
  const [newTagName, setNewTagName] = useState('')

  
  
  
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

  const handleRemoveTag = (tag) => {
    let newTagList = showTagList
    newTagList = newTagList.filter((item) => item !== tag)
    setShowTagList(newTagList) 
   }

  const handleAddTag = (newTagName) => {
    if (newTagName.length > 0) {
      setShowTagList([...showTagList, newTagName])
      setNewTagName('')
  }
    
  }


  const styles = StyleSheet.create({
    popup: {
      borderRadius: 7,
      backgroundColor: '#1e1e1e',
    },

    headerText: {
      fontFamily: 'Poppins-SemiBold',
      color: '#f1f1f1',
    },

    modalText: {
      fontFamily: 'Poppins-Medium',
      color: '#f1f1f1',
    },

    subtext: {
      fontFamily: 'Poppins-Italic',
      color: '#cccccc',
    },

    redText :{
      color: '#CF6679', 
      fontFamily: 'Poppins-SemiBold',
    },

    line: {
      borderColor: 'rgba(204,204,204,0.35)',
    },

    cancelButton: {
      borderRadius: 9999,
      borderWidth: 1.5, 
      borderColor: '#5d5d5d',
      justifyContent: 'center',
      alignItems: 'center',
    },
  
    fillButton: {
      borderRadius: 9999,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#CF6679',
    },

    description: {
      fontFamily: 'Poppins-Regular',
      color: '#ededed',
    },
  
    buttonText: {
      fontFamily: 'Poppins-Bold',
      color: '#f1f1f1',
    },

    question: {
      fontFamily: 'Poppins-Medium',
      color: '#ededed',
    },

    filterBox: {
      backgroundColor: '#0d0d0d',
      borderRadius: 4,
      borderWidth: 1.25,
      borderColor: '#686868',
    }

  })
  
  
  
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
        exportSelection, setExportSelection,
        renamedDoc, setRenamedDoc,
        showClearPopup, setShowClearPopup,
        newTagName, setNewTagName,
        showTagList, setShowTagList,
        

        sharedWith,


        handleSelectDocument,
        handleRemoveTag,
        handleAddTag,


        styles,
      }
  }
  
  export default useModalHelpers;