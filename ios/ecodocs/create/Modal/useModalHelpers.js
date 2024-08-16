import { useState, useRef } from "react"
import {StyleSheet} from "react-native"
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
  } = useUniversalState();

  const {
    forms, setForms,
  } = useGlobalState();

  const {
    updateForm,
  } = useFetchHelpers()
  
  
  
  
  // STATE VALUES
  const [inDocument, setInDocument] = useState(true)
  const [showFindAndReplace, setShowFindAndReplace] = useState(false)
  const [showPageSetup, setShowPageSetup] = useState(false)
  const [verticalOrientation, setVerticalOrientation] = useState(true)
  const [showPaperSize, setShowPaperSize] = useState(false)
  const [showMargins, setShowMargins] = useState(false)
  const [showCustomMargins, setShowCustomMargins] = useState(false)
  const [topCustomMargin, setTopCustomMargin] = useState(null)
  const [bottomCustomMargin, setBottomCustomMargin] = useState(null)
  const [leftCustomMargin, setLeftCustomMargin] = useState(null)
  const [rightCustomMargin, setRightCustomMargin] = useState(null)
  const [showVersionControl, setShowVersionControl] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const [showAssignDocument, setShowAssignDocument] = useState(false)
  const [showShareTemplate, setShowShareTemplate] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const [showRename, setShowRename] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [shared, setShared] = useState('No One')
  const [paperSize, setPaperSize] = useState('Letter (8.5 x 11 in)')
  const [margins, setMargins] = useState("Default")
  const [versions, setVersions] = useState(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [newDocument, setNewDocument] = useState(null)
  const [exportSelection, setExportSelection] = useState(0)
  const [renamedDoc, setRenamedDoc] = useState('')
  const [showClearPopup, setShowClearPopup] = useState(false)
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

  let customMargins = [
    {label: 'Top', value: '1'},
    {label: 'Bottom', value: '1'},
    {label: 'Left', value: '1'},
    {label: 'Right', value: '1'},
  ]
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleSelectDocument = async() => {
    const doc = await DocumentPicker.getDocumentAsync()
    setNewDocument(doc)
  }

  const handleArchive = async() => {
    await updateForm(formID, 'archived', archived=true)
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

  const updateCustomMargins = () => {
    if(topCustomMargin <= 0 || 
      bottomCustomMargin <= 0 || 
      leftCustomMargin <= 0 || 
      rightCustomMargin <= 0) {
        setPopupMsgState({ message: `Please enter margin values above 0.`, success: false });
        setClearPopupState(true);
    } else {
        if (topCustomMargin === null) setTopCustomMargin(1);
        if (bottomCustomMargin === null) setBottomCustomMargin(1);
        if (leftCustomMargin === null) setLeftCustomMargin(1);
        if (rightCustomMargin === null) setRightCustomMargin(1);
    
        if (topCustomMargin !== customMargins[0].value || 
            bottomCustomMargin !== customMargins[1].value || 
            leftCustomMargin !== customMargins[2].value || 
            rightCustomMargin !== customMargins[3].value) {
          customMargins[0].value = topCustomMargin;
          customMargins[1].value = bottomCustomMargin;
          customMargins[2].value = leftCustomMargin;
          customMargins[3].value = rightCustomMargin;
        }
    
        setPopupMsgState({ message: `Changes saved!`, success: true });
        setClearPopupState(true);
    }
  };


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

  })
  
  
  
      return {
        inDocument, setInDocument,
        showFindAndReplace, setShowFindAndReplace,
        showPageSetup, setShowPageSetup,
        verticalOrientation, setVerticalOrientation,
        showPaperSize, setShowPaperSize,
        showMargins, setShowMargins,
        showVersionControl, setShowVersionControl,
        showExport, setShowExport,
        showUpload, setShowUpload,
        showAssignDocument, setShowAssignDocument,
        showShareTemplate, setShowShareTemplate,
        showTags, setShowTags,
        showRename, setShowRename,
        showArchive, setShowArchive,
        shared, setShared,
        paperSize, setPaperSize,
        margins, setMargins,
        versions, setVersions,
        isFavorite, setIsFavorite,
        exportSelection, setExportSelection,
        renamedDoc, setRenamedDoc,
        showClearPopup, setShowClearPopup,
        newTagName, setNewTagName,
        tagList, setTagList,
        hiddenTextInputRef,
        showCustomMargins, setShowCustomMargins,
        topCustomMargin, setTopCustomMargin,
        bottomCustomMargin, setBottomCustomMargin,
        leftCustomMargin, setLeftCustomMargin,
        rightCustomMargin, setRightCustomMargin,
        

        sharedWith,
        paperSizes,
        marginOptions,
        customMargins,


        handleSelectDocument,
        handleRemoveTag,
        handleAddTag,
        handleArchive,
        scrollViewRef,
        addTagAndScroll,
        updateCustomMargins,




        styles,
      }
  }
  
  export default useModalHelpers;