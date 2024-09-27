import { useState, useRef } from "react"
import { StyleSheet } from "react-native"
import { useGlobalState } from "../../Context"
import { useUniversalState } from '../../../Context';
// import { useFetchHelpers } from '.././useFetchHelpers';
import * as DocumentPicker from 'expo-document-picker';
import useFetchHelpers from "../../useFetchHelpers";

const useModalHelpers = () => {

  // CONTEXT VALUES
  const {
    setPopupMsgState,
    setClearPopupState,
    forms, setForms,
    userEmail,
    firstName,
    lastName,
    setSurveys
  } = useUniversalState();

  const {
    docInfo,
    elements,
    populateModal, setPopulateModal,
  } = useGlobalState();

  const {
    updateForm,
    createSurvey,
    getSurveys,
  } = useFetchHelpers()
  
  
  
  
  // STATE VALUES
  const [inDocument, setInDocument] = useState(true)
  const [showFindAndReplace, setShowFindAndReplace] = useState(false)
  const [findText, setFindText] = useState('')
  const [replacingText, setReplacingText] = useState('')
  const [showPageSetup, setShowPageSetup] = useState(false)
  const [orientation, setOrientation] = useState('vertical')
  const [showPaperSize, setShowPaperSize] = useState(false)
  const [showMargins, setShowMargins] = useState(false)
  const [showCustomMargins, setShowCustomMargins] = useState(false)
  const [customMargins, setCustomMargins] = useState([
    {label: 'Top', value: null},
    {label: 'Bottom', value: null},
    {label: 'Left', value: null},
    {label: 'Right', value: null},
  ])
  const [showClearAll, setShowClearAll] = useState(false)
  const [showVersionControl, setShowVersionControl] = useState(false)
  const [docVersionDates, setDocVersionDates] = useState('newest')
  const [showExport, setShowExport] = useState(false)
  const [showPreview, setShowPreview] = useState(false) 
  const [showUpload, setShowUpload] = useState(false)
  const [showAssignDocument, setShowAssignDocument] = useState(populateModal)
  const [assignmentStatus, setAssignmentStatus] = useState('completed')
  const [showShareTemplate, setShowShareTemplate] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const [showRename, setShowRename] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [shared, setShared] = useState('No One')
  const [paperSize, setPaperSize] = useState('Letter (8.5 x 11 in)')
  const [margins, setMargins] = useState("Default")
  const [versions, setVersions] = useState(null)
  const [newDocument, setNewDocument] = useState(null)
  const [exportList, setExportList] = useState([])
  const [exportSelected, setExportSelected] = useState(false)
  const [renamedDoc, setRenamedDoc] = useState('')
  const [showClearTagsPopup, setShowClearTagsPopup] = useState(false)
  const [tagList, setTagList] = useState([])
  const [newTagName, setNewTagName] = useState('')
  const hiddenTextInputRef = useRef(null);

  
  
  
  // REFS
  
  
  
  
  // CONSTANTS
  const sharedWith = [
    {label: 'Everyone (Organization & Global)', value: 'Everyone'},
    {label: 'Global', value: 'Global'},
    {label: 'Organization', value: 'Organization'},
    {label: 'No One', value: 'No One'}
  ]

  const paperSizes = [
    {label: 'Letter (8.5 x 11 in)', value: 'Letter (8.5 x 11 in)'},
    {label: 'Legal (8.5 x 14 in)', value: 'Legal (8.5 x 14 in)'},
    {label: 'A4 (8.27 x 11.69 in)', value: 'A4 (8.27 x 11.69 in)'},
  ]


  const marginOptions = [
    {label: 'Default', value: 'Default'},
    {label: 'Narrow', value: 'Narrow'},
    {label: 'Wide', value: 'Wide'},
    {label: 'Custom', value: 'Custom'},
  ]

  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleCreateSurvey = async (role) => {
    const newSurvey = {
      projectID: docInfo.projectID,
      formID: docInfo.formID,
      userEmail: role.email,
      userName: role.name,
      versionID: docInfo.currentVersion,
      elements, elements,
    }
    console.log(newSurvey)
    await createSurvey(newSurvey)
    const newSurveys = await getSurveys(docInfo.projectID)
    setSurveys(newSurveys)
  }
  const handleSelectDocument = async() => {
    const doc = await DocumentPicker.getDocumentAsync()
    setNewDocument(doc)
  }

  const handleArchive = async() => {
    await updateForm(formID, 'archived', true)
  }

  const handleRemoveTag = (tag) => {
    let newTagList = tagList
    newTagList = newTagList.filter((item) => item !== tag)
    setTagList(newTagList) 
   }

  const handleAddTag = (newTagName) => {
    if (tagList.includes(newTagName)) {
      setPopupMsgState({ message: `Tag already exists.`, success: false });
      setClearPopupState(true);
  } else if (newTagName.length <= 0) {
      setPopupMsgState({ message: `Please enter a tag.`, success: false });
      setClearPopupState(true);
  } else {
      setTagList([...tagList, newTagName])
      setNewTagName('')
  }
}

  const handleAddExport = (doc) => {
    let newExportList = exportList
    newExportList.push(doc)
    setExportList(newExportList)
  }

  const handleRemoveExport = (doc) => {
    let newExportList = exportList
    newExportList = newExportList.filter((item) => item !== doc)
    setExportList(newExportList)
  }

  const updateCustomMargins = () => {
    let tempArray = customMargins;

    for (let i = 0; i < 4; i++) {
      if (tempArray[i].value === null) {
        tempArray[i].value = 1;
      }
      if (tempArray[i].value < 0) {  
        setPopupMsgState({ message: `Please enter margin values above 0.`, success: false });
        setClearPopupState(true);
        revertCustomMargins();
        return;
      }
    }

    for (const margin of tempArray) {
      // if (margin.value !== docInfo[`margin${margin.label}`]) {
        updateForm(docInfo.formID, `margin${margin.label}`, margin.value);
        // }
      }

    setPopupMsgState({ message: `Changes saved!`, success: true });
    setClearPopupState(true);
    
  };

  const updateCustomMarginInputs = (value, index) => {
    const tempArray = [...customMargins];
    tempArray[index].value = value; 
    setCustomMargins(tempArray);
  }

  const revertCustomMargins = () => {
    let tempArray = customMargins;

    for (const margin of tempArray) {
      margin.value = docInfo[`margin${margin.label}`] ? docInfo[`margin${margin.label}`] : null;
    }
  }


  const scrollViewRef = useRef(null);

  const addTagAndScroll = (handleAddTag, newTagName) => {
    handleAddTag(newTagName);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100); 
  };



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

    grayText: {
      fontFamily: 'Poppins-Regular',
      color: '#cccccc',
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
    },

    findReplaceBox: {
      backgroundColor: '#1e1e1e',
      borderRadius: 5,
      borderWidth: 1.35,
      borderColor: 'rgba(204,204,204,0.5)',
      color: '#f1f1f1',
      fontFamily: 'Inter-Regular',
    }

  })
  
  
  
      return {
        inDocument, setInDocument,
        showClearAll, setShowClearAll,
        showFindAndReplace, setShowFindAndReplace,
        findText, setFindText,
        replacingText, setReplacingText,
        showPageSetup, setShowPageSetup,
        orientation, setOrientation,
        showPaperSize, setShowPaperSize,
        showMargins, setShowMargins,
        showVersionControl, setShowVersionControl,
        docVersionDates, setDocVersionDates,
        showExport, setShowExport,
        showPreview, setShowPreview,
        showUpload, setShowUpload,
        showAssignDocument, setShowAssignDocument,
        assignmentStatus, setAssignmentStatus,
        showShareTemplate, setShowShareTemplate,
        showTags, setShowTags,
        showRename, setShowRename,
        showArchive, setShowArchive,
        shared, setShared,
        paperSize, setPaperSize,
        margins, setMargins,
        versions, setVersions,
        exportList, setExportList,
        exportSelected, setExportSelected,
        renamedDoc, setRenamedDoc,
        showClearTagsPopup, setShowClearTagsPopup,
        newTagName, setNewTagName,
        tagList, setTagList,
        hiddenTextInputRef,
        showCustomMargins, setShowCustomMargins,
        customMargins, setCustomMargins,
        

        sharedWith,
        paperSizes,
        marginOptions,


        handleSelectDocument,
        handleRemoveTag,
        handleAddTag,
        handleArchive,
        scrollViewRef,
        addTagAndScroll,
        updateCustomMargins,
        updateCustomMarginInputs,
        revertCustomMargins,
        handleAddExport,
        handleRemoveExport,
        handleCreateSurvey,





        styles,
      }
  }
  
  export default useModalHelpers;