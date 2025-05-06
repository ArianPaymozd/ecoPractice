import { useState, useRef, useEffect } from "react"
import { StyleSheet } from "react-native"
import { useGlobalState } from "../../Context"
import { useUniversalState } from '../../../Context';
// import { useFetchHelpers } from '.././useFetchHelpers';
import * as DocumentPicker from 'expo-document-picker';
import useFetchHelpers from "../../useFetchHelpers";
import * as Print from 'expo-print';
import Fuse from 'fuse.js';
import { shareAsync } from 'expo-sharing';
import Config from '../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from "react-redux";
import { closeAssignPopup, closeAssign, replaceCustomEvery, replaceRepeat, replaceCustomFrequency, openCustomRepeat, closeRepeatSelection, openRepeatSelection, replaceFilteredAssignees, replaceAssigneeSearch, replaceAssignList, openVersionSelection, closeVersionSelection, replaceDocInfo, replaceElements, replacePreviewElements, replaceTags, replaceVersions, replaceSelectedVersion, selectSelectedRepeat } from "../../slices/docsDataSlice";
import { replacePopupMsg, triggerPopupMsgClear } from "../../../slices/globalValuesSlice";
import { replaceForms, replaceSurveys } from "../../../slices/globalDataSlice";
import { captureRef } from "react-native-view-shot"
import { RRule } from "rrule";
import { archiveFormController } from "../../LocalData/controllers/formControllers";

const useModalHelpers = (useCanvasHelpers) => {

  // CONTEXT VALUES
  const {
    forms,
    userEmail,
    firstName,
    lastName,
    surveys,
    timeConverter,
    getResponsiveHeight,
    getResponsiveWidth,
    projectID,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    roles,
  } = useUniversalState();

  const {
    docInfo,
    elements,
    populateModal, setPopulateModal,
    handleFavoriteTemplate,
    versions,
    setShowPreviewMode,
    setCameFromModal,
    mostUsedTags, setMostUsedTags,
    replaceText, setReplaceText,
    replacedText, setReplacedText,
    modalDocID,
    setShowModal,
    showDocs, setShowDocs,
    setShowCanvas,
    setShowTemplatePage,
    showVersionSelection,
    selectedVersion,
    assignList,
    showRepeatSelection,
    previewElements,
    
  } = useGlobalState();

  const {
    updateForm,
    createSurvey,
    getSurveys,
    getTemplate,
    getTags,
    getProjectTags,
    getTemplates,
    createTag,
    deleteTag,
    getVersions,
    getFormVersion,
    getSurvey,
    getMostUsedTags,
    updateElements,
    createVersion,
    replaceSurvey,
    updateSurvey,
  } = useFetchHelpers()
  
  const dispatch = useDispatch()
  
  
  // STATE VALUES
  const [modalDoc, setModalDoc] = useState({})
  const [modalElements, setModalElements] = useState([])
  const [modalVersions, setModalVersions] = useState({})
  const [tagList, setTagList] = useState([])
  const [orientation, setOrientation] = useState(docInfo.height > docInfo.width ? 'portrait' : 'landscape')
  const paperSizes = [
    {label: 'Letter (8.5 x 11 in)', value: 0, height: 792, width: 612},
    {label: 'Legal (8.5 x 14 in)', value: 1, height: 1008, width: 612},
    {label: 'A4 (8.27 x 11.69 in)', value: 2, height: 841, width: 595},
  ]
  const [paperSize, setPaperSize] = useState(docInfo.width ? paperSizes.find(size => (size.height === docInfo.height || size.height === docInfo.width) && (size.width === docInfo.width || size.width === docInfo.height)).value : 0)
  const [customMargins, setCustomMargins] = useState([
    {label: 'Top', value: null},
    {label: 'Bottom', value: null},
    {label: 'Left', value: null},
    {label: 'Right', value: null},
  ])
  const [shared, setShared] = useState('No One')
  const marginOptions = [
    {label: 'Default', value: 'Default', top: 72, bottom: 72, left: 72, right: 72},
    {label: 'Narrow', value: 'Narrow', top: 36, bottom: 36, left: 36, right: 36},
    {label: 'Wide', value: 'Wide', top: 72, bottom: 72, left: 144, right: 144},
    {label: 'Custom', value: 'Custom'},
  ]
  const [margins, setMargins] = useState(null)
  const [exportList, setExportList] = useState([])
  const [showTeammateResponse, setShowTeammateResponse] = useState(false)
  const [showFindAndReplace, setShowFindAndReplace] = useState(false)
  const [findText, setFindText] = useState('')
  const [replacingText, setReplacingText] = useState('')
  const [showPageSetup, setShowPageSetup] = useState(false)
  const [showPaperSize, setShowPaperSize] = useState(false)
  const [showMargins, setShowMargins] = useState(false)
  const [showCustomMargins, setShowCustomMargins] = useState(false)
  const [showClearAll, setShowClearAll] = useState(false)
  const [showVersionControl, setShowVersionControl] = useState(false)
  const [docVersionDates, setDocVersionDates] = useState('newest')
  const [showExport, setShowExport] = useState(false)
  const [showPreview, setShowPreview] = useState(false) 
  const [showUpload, setShowUpload] = useState(false)
  const [showAssignDocument, setShowAssignDocument] = useState(false)
  const [showAssign, setShowAssign] = useState(populateModal)
  const [showShareTemplate, setShowShareTemplate] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const [showRename, setShowRename] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [newDocument, setNewDocument] = useState(null)
  const [exportSelected, setExportSelected] = useState(false)
  const [renamedDoc, setRenamedDoc] = useState('')
  const [showClearTagsPopup, setShowClearTagsPopup] = useState(false)
  const [newTagName, setNewTagName] = useState('')
  const [previewVersion, setPreviewVersion] = useState(null)
  const [showPreviewVersion, setShowPreviewVersion] = useState(false)
  const [showLoadVersion, setShowLoadVersion] = useState(false) 
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [assignDueDate, setAssignDueDate] = useState(null)
  const [showOverwrite, setShowOverwrite] = useState(false)
  const [responseElements, setResponseElements] = useState([])
  const [responseInfo, setResponseInfo] = useState({})
  const [showReassign, setShowReassign] = useState(false)
  const [replaceRole, setReplaceRole] = useState(null)
  const [replaceSurveyID, setReplaceSurveyID] = useState(null)
  const hiddenTextInputRef = useRef(null);
  const [selectedEvery, setSelectedEvery] = useState(1)
  const [selectedFrequency, setSelectedFrequency] = useState('daily')
  const [repeatRule, setRepeatRule] = useState({})

  
  
  
  // REFS
  
  
  
  
  // CONSTANTS

  const sharedWith = [
    {label: 'Everyone (Organization & Global)', value: 3},
    {label: 'Global', value: 2},
    {label: 'Organization', value: 1},
    {label: 'No One', value: 0}
  ]

  const frequencyOptions = [
    {label: 'Daily', value: 'daily'},
    {label: 'Weekly', value: 'weekly'},
    {label: 'Monthly', value: 'monthly'},
    {label: 'Yearly', value: 'yearly'},
  ]

  const repeatOptions = [
    {label: 'Never', value: 'never'},
    {label: 'Daily', value: 'daily'},
    {label: 'Weekdays', value: 'weekdays'},
    {label: 'Weekends', value: 'weekends'},
    {label: 'Weekly', value: 'weekly'},
    {label: 'Bi-Weekly', value: 'bi-weekly'},
    {label: 'Monthly', value: 'monthly'},
    {label: 'Quarterly', value: 'quarterly'},
    {label: 'Yearly', value: 'yearly'},
    {label: 'Custom', value: 'custom'},
  ]

  const fuseOptions = {
    keys: ['name'],
    threshold: 0.5,
    includeScore: true,
    ignoreLocation: true,  
    minMatchCharLength: 1, 
  };

  const fuseAssignees = new Fuse(
    roles,
    fuseOptions
  )



  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    fillModal()
  }, [assignDueDate, JSON.stringify(versions), JSON.stringify(elements), JSON.stringify(docInfo), modalDocID, forms])
  
  
  
  // FUNCTIONS
  const handleSetRule = (type) => {
    let rule
    const dtstart = new Date(assignDueDate);
    dispatch(replaceRepeat(type))

    switch (type) {
      case 'daily':
        rule = {
          freq: RRule.DAILY,
          dtstart: dtstart,
        }
        break;
      case 'weekdays':
        rule = {
          freq: RRule.WEEKLY,
          byweekday: [RRule.MO, RRule.TU, RRule.WE, RRule.TH, RRule.FR],
          dtstart: dtstart,
        }
        break;
      case 'weekends':
        rule = {
          freq: RRule.WEEKLY,
          byweekday: [RRule.SA, RRule.SU],
          dtstart: dtstart,
        }
        break;
      case 'weekly':
        rule = {
          freq: RRule.WEEKLY,
          dtstart: dtstart,
        }
        break;
      case 'bi-weekly':
        rule = {
          freq: RRule.WEEKLY,
          interval: 2,
          dtstart: dtstart,
        }
        break;
      case 'monthly':
        rule = {
          freq: RRule.MONTHLY,
          dtstart: dtstart,
        }
        break;
      case 'quarterly':
        rule = {
          freq: RRule.MONTHLY,
          interval: 3,
          dtstart: dtstart,
        }
        break;
      case 'yearly':
        rule = {
          freq: RRule.YEARLY,
          dtstart: dtstart,
        }
        break;
      case 'custom':
        rule = {
          freq: RRule.DAILY,
          dtstart: dtstart,
        }
        setSelectedFrequency('daily')
        dispatch(openCustomRepeat())
        break
    }
    setRepeatRule(rule)
}

  const updateVersion = async () => {
    await updateForm(modalDoc.formID, 'currentVersion', docInfo.currentVertsion);
    await updateForm(modalDoc.formID, 'lastModified', docInfo.lastModified);

    // const { template, elements } = await getTemplate(modalDoc.formID);
    // const docs = await getTemplates()
    
    // setModalElements(elements);
    // dispatch(replaceForms(docs));
    // dispatch(replaceElements(elements));
    // dispatch(replaceDocInfo(template));
    // dispatch(replaceAssignList([]));
      
  
  }
  
  const fillModal = async () => {
    if (modalDocID.length) {
      const doc = forms.find(form => form.formID === modalDocID)
      setModalDoc(doc)
      setShared(doc.shared)
      const {elements : savedElements} = await getTemplate(modalDocID)
      if (elements.length || (savedElements.length && !elements.length)) {
        setModalElements(elements)
      } else {
        setModalElements(savedElements)
      }
      const curVersions = versions.length ? versions : await getVersions(modalDocID)
      const organizedVersions = {}
      for (const version of curVersions) {
        let date = timeConverter(version.createdOn).date
        if (organizedVersions[date]) {
          organizedVersions[date].push(version)
        } else {
          organizedVersions[date] = [version]
        }
      }
      setModalVersions(organizedVersions)
      const tags = await getTags(modalDocID)
      setTagList(tags.tags)
      const foundMargin = marginOptions.find(option => option.top === doc.marginTop && option.bottom === doc.marginBottom && option.left === doc.marginLeft && option.right === doc.marginRight)
      if (foundMargin) {
        setMargins(foundMargin.value)
      } else {
        setMargins('Custom')
        setCustomMargins([
          {label: 'Top', value: doc.marginTop / 72},
          {label: 'Bottom', value: doc.marginBottom / 72},
          {label: 'Left', value: doc.marginLeft / 72},
          {label: 'Right', value: doc.marginRight / 72},
        ])
      }
    }
  }

  const sorter = (array) => {
    if (docVersionDates === 'newest') {
      return array.sort((a, b) => b.createdOn - a.createdOn)
    } else {
      return array.sort((a, b) => a.createdOn - b.createdOn)
    }
  }
    
  
  const orderElements = (elements) => {
    const {setEmptyTables, emptyTables} = useCanvasHelpers
    let newElements = elements.some(e => {
      return !e.index && e.index !== 0
    }) 
    ? [...elements].sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)).filter(doc => !doc.cellID)
    : [...elements].sort((a, b) => a.index - b.index).filter(doc => !doc.cellID)
    const inTable = {}
    let cells = []
    for (const element of newElements.filter(doc => doc.elementType === "table")) {
      const tableEls = elements.filter(doc => doc.tableID === element.elementID).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))
      if (tableEls.length === 0) {
        setEmptyTables({ ...emptyTables, [element.elementID]: element })
      }
      inTable[element.elementID] = tableEls
      cells = [...cells, ...element.cells]
    }
    let res = []
    for (const element of newElements) {
      if (element.elementType === "table") {
        res = [...res, ...inTable[element.elementID]]
      } else {
        res.push(element)
      }
    }
    for (const i in res) {
      const element = res[i]
      element.index = parseInt(i)
    }
    for (const id of Object.keys(inTable)) {
      res.push(elements.find(doc => doc.elementID === id))
    }
    return res.filter(doc => !doc.cellID || cells.some(cell => cell.id === doc.cellID));
  }
  
  
  
  // HANDLERS

  const handleToggleVersionDropdown = (status) => {
    if (status) {
      dispatch(openVersionSelection())
    } else {
      dispatch(closeVersionSelection())
    }
  }

  const handleToggleRepeatDropdown = (status) => {
    if (status) {
      dispatch(openRepeatSelection())
    } else {
      dispatch(closeRepeatSelection())
    }
  }

  const handleOpenAssign = async () => {
    if (!docInfo || docInfo.formID !== modalDoc.formID) setCameFromModal(true)
    const versions = await getVersions(modalDoc.formID)
    dispatch(replaceVersions(versions))
    const {template, elements: serverElements} = await getTemplate(modalDoc.formID)
    const curElements = elements && elements.length ? elements : serverElements
    const newElements = orderElements(curElements)
    dispatch(replaceElements(curElements))
    dispatch(replacePreviewElements(newElements.filter(element => element.elementType !== "table")))
    dispatch(replaceDocInfo(template))
    setShowPreviewMode(true)

    setShowPreviewMode(true)
    setShowCanvas(true)
    setShowDocs(false)
    setShowModal(false)
  }

  const handleChangeOrientation = async (orientation) => {
    setOrientation(orientation)
    const {screenshotRefs, handleUnselectElement} = useCanvasHelpers
    handleUnselectElement()
    const greater = docInfo.width > docInfo.height ? docInfo.width : docInfo.height
    const lesser = docInfo.width < docInfo.height ? docInfo.width : docInfo.height
    const newWidth = orientation === 'landscape' ? greater : lesser
    const newHeight = orientation === 'portrait' ? greater : lesser
    const widthScale = newWidth / docInfo.width
    const heightScale = newHeight / docInfo.height
    const newElements = [...modalElements.map(element => {
      if (element.cellID) return element
      if (element.elementType === 'table') {
        const widthKeys = Object.keys(element).filter(key => key.includes('width'))
        const heightKeys = Object.keys(element).filter(key => key.includes('height'))
        const widths = {}
        const heights = {}
        for (const width of widthKeys) {
          widths[width] = element[width] * widthScale
        }
        for (const height of heightKeys) {
          heights[height] = element[height] * heightScale
        }
        return {
          ...element,
          x: element.x * widthScale,
          y: element.y * heightScale,
          width: element.width * widthScale,
          height: element.height * heightScale,
          ...widths,
          ...heights,
        }
      }
      return {
        ...element,
        x: element.x * widthScale,
        y: element.y * heightScale,
        width: element.width * widthScale,
        height: element.height * heightScale,
      }
    })]
    setModalDoc({...modalDoc, width: newWidth, height: newHeight})
    await updateForm(modalDoc.formID, 'width', newWidth)
    await updateForm(modalDoc.formID, 'height', newHeight)
    dispatch(replaceElements(newElements))
    dispatch(replaceDocInfo({...modalDoc, width: newWidth, height: newHeight}))
    setTimeout(async () => {
      const uri = await captureRef(screenshotRefs.current[0], {format: 'png', quality: 1})
      await createVersion(modalDoc.formID, newElements, newHeight, newWidth, uri, true)
      const {template, elements} = await getTemplate(docInfo.formID)
      const versions = await getVersions(docInfo.formID)
      const docs = await getTemplates()
      dispatch(replaceVersions(versions))
      dispatch(replaceElements(elements))
      dispatch(replaceDocInfo(template))
      dispatch(replaceForms(docs))


      setModalDoc(template)
      setModalElements(newElements)
    }, 500)
  }
  
  const handleSetPaperSize = async (size) => {
    setPaperSize(size)
    const info = paperSizes.find(paper => paper.value === size)
    const {screenshotRefs, handleUnselectElement} = useCanvasHelpers
    handleUnselectElement()
    const greater = info.width > info.height ? info.width : info.height
    const lesser = info.width < info.height ? info.width : info.height
    const newWidth = orientation === 'landscape' ? greater : lesser
    const newHeight = orientation === 'portrait' ? greater : lesser
    const widthScale = newWidth / docInfo.width
    const heightScale = newHeight / docInfo.height
    console.log("SCALE", widthScale, heightScale)
    const newElements = [...modalElements.map(element => {
      if (element.cellID) return element
      if (element.elementType === 'table') {
        const widthKeys = Object.keys(element).filter(key => key.includes('width'))
        const heightKeys = Object.keys(element).filter(key => key.includes('height'))
        const widths = {}
        const heights = {}
        for (const width of widthKeys) {
          widths[width] = element[width] * widthScale
        }
        for (const height of heightKeys) {
          heights[height] = element[height] * heightScale
        }
        return {
          ...element,
          x: element.x * widthScale,
          y: element.y * heightScale,
          width: element.width * widthScale,
          height: element.height * heightScale,
          ...widths,
          ...heights,
        }
      }
      return {
        ...element,
        x: element.x * widthScale,
        y: element.y * heightScale,
        width: element.width * widthScale,
        height: element.height * heightScale,
      }
    })]
    setModalDoc({...modalDoc, width: newWidth, height: newHeight})
    await updateForm(modalDoc.formID, 'width', newWidth)
    await updateForm(modalDoc.formID, 'height', newHeight)
    dispatch(replaceElements(newElements))
    dispatch(replaceDocInfo({...modalDoc, width: newWidth, height: newHeight}))
    setTimeout(async () => {
      const uri = await captureRef(screenshotRefs.current[0], {format: 'png', quality: 1})
      await createVersion(modalDoc.formID, newElements, newHeight, newWidth, uri, true)
      const {template, elements} = await getTemplate(docInfo.formID)
      const versions = await getVersions(docInfo.formID)
      const docs = await getTemplates()
      dispatch(replaceVersions(versions))
      dispatch(replaceElements(elements))
      dispatch(replaceDocInfo(template))
      dispatch(replaceForms(docs))


      setModalDoc(template)
      setModalElements(newElements)
    }, 500)
  }


  const handleShare = async (value) => {
    await updateForm(modalDoc.formID, 'shared', value)
    const docs = await getTemplates()
    const doc = docs.find(doc => doc.formID === modalDoc.formID)
    dispatch(replaceForms(docs))
    setModalDoc(doc)
    setShared(doc.shared)
    setShowShareTemplate(false)
  }


  const handleRepeatSelection = async (data) => {

  }


  const handleFavorite = async (formID, status) => {
    const docs = await handleFavoriteTemplate(formID, status)
    const doc = docs.find(doc => doc.formID === modalDoc.formID)
    setModalDoc(doc)
  }

  const handleExportPreview = async (s) => {
    const {survey, elements} = await getSurvey(s.formID, s.versionID, s.userEmail)
    setResponseElements(elements.sort((a, b) => a.index - b.index))
    setShowTeammateResponse(true)
    setResponseInfo(survey)
  }

  const handleCreateSurvey = async (role) => {
    let newOptional = 0 
    let newRequired = 0
    for (let i of elements) {
      const newElement = { ...i }
      if (newElement.required === undefined) {
        newElement['required'] = true
        newRequired++
      } else if (newElement.required === true) {
        newRequired++
      } else if (newElement.required === false) {
        newOptional++
      }
    }
    const newSurvey = {
      projectID: modalDoc.projectID,
      formID: modalDoc.formID,
      userEmail: role.email,
      userName: role.name,
      versionID: modalDoc.currentVersion,
      elements: modalElements,
      dueOn: assignDueDate,
      requiredQuestions: newRequired,
      optionalQuestions: newOptional,
      answeredRequired: 0,
      answeredOptional: 0,
    }
    await createSurvey(newSurvey)
    const newSurveys = await getSurveys(modalDoc.projectID)
    dispatch(replaceSurveys(newSurveys))
    setShowReassign(false)
  }

  const handleMultiAssign = async () => {
    let newSurvey = {}
    let newOptional = 0 
    let newRequired = 0
    for (let i of elements) {
      const newElement = { ...i }
      if (newElement.required === undefined) {
        newElement['required'] = true
        newRequired++
      } else if (newElement.required === true) {
        newRequired++
      } else if (newElement.required === false) {
        newOptional++
      }
    }
    for (const role of assignList) {
      newSurvey = {
        projectID: modalDoc.projectID,
        formID: modalDoc.formID,
        userEmail: role.email,
        userName: role.name,
        versionID: modalDoc.currentVersion,
        elements: modalElements,
        dueOn: assignDueDate,
        repeatType: selectedFrequency ? selectedFrequency : null,
        repeatRule: repeatRule ? repeatRule : null,
        requiredQuestions: newRequired,
        optionalQuestions: newOptional,
        answeredRequired: 0,
        answeredOptional: 0,
      }

      await createSurvey(newSurvey)
      

    }
    const newSurveys = await getSurveys(modalDoc.projectID)
    
    dispatch(replaceSurveys(newSurveys))
    dispatch(replaceAssignList([]))
    dispatch(replaceAssigneeSearch(''))
    setSelectedFrequency('daily')
    dispatch(closeAssignPopup())
    setShowAssign(false)
    //dispatch(closeAssign())
    setShowModal(false);
    dispatch(replacePopupMsg({ message: `Surveys assigned!`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleReplaceSurvey = async (surveyID) => {
    await replaceSurvey(surveyID, modalDoc.currentVersion, modalElements, assignDueDate)
    const newSurveys = await getSurveys(modalDoc.projectID)
    dispatch(replaceSurveys(newSurveys))
    setShowReassign(false)
  }

  
  const handleSelectDocument = async() => {
    const doc = await DocumentPicker.getDocumentAsync()
    setNewDocument(doc)
  }

  const handleAssigneeSearch = (name) => {
    if (name.length === 0) {
      dispatch(replaceAssigneeSearch(''))
      dispatch(replaceFilteredAssignees([]))
      return
    }

    const result = fuseAssignees.search(name)

    const sortedResults = result.sort((a, b) => a.score - b.score);
  
    const filteredResults = sortedResults.filter(result => result.score < 0.5);
  
    const filteredAssignees = filteredResults.map(result => result.item);
    dispatch(replaceAssigneeSearch(name))
    dispatch(replaceFilteredAssignees(filteredAssignees))
  }
  

  const handleArchive = async() => {
    // await fetch(`${Config.ECODOCS_SERVER}/api/forms/archive`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //   },
    //   body: JSON.stringify(
    //     {
    //       formID: modalDoc.formID,
    //       status: true,
    //     }
    //   ),
    // });
    await archiveFormController(
      {
        formID: modalDoc.formID,
        status: true,
      }
    )
    const templates = await getTemplates()
    dispatch(replaceForms(templates))
    const surveys = await getSurveys(projectID)
    dispatch(replaceSurveys(surveys))
    const mostUsed = await getMostUsedTags()
    setMostUsedTags(mostUsed)
    setShowArchive(false)
    setShowModal(false)
    setShowCanvas(false)
    setShowDocs(true)
    dispatch(replacePopupMsg({ message: `Template archived.`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleClearTags = async () => {
    for (const tag of tagList) {
      await deleteTag(modalDoc.formID, tag)
    }
    const newTags = await getProjectTags()
    dispatch(replaceTags(newTags))
    const newTagList = newTags.find((i) => i.formID === modalDoc.formID)
    setTagList(newTagList.tags)
    setShowClearTagsPopup(false);
    dispatch(replacePopupMsg({ message: `Tags cleared!`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleRemoveTag = async (tag) => {
    await deleteTag(modalDoc.formID, tag)
    const newTags = await getProjectTags()
    dispatch(replaceTags(newTags))
    const newTagList = newTags.find((i) => i.formID === modalDoc.formID)
    setTagList(newTagList.tags)
   }

  const handleAddTag = async (newTagName) => {
    if (tagList.includes(newTagName)) {
      dispatch(replacePopupMsg({ message: `Tag already exists.`, success: false }));
      dispatch(triggerPopupMsgClear())
  } else if (newTagName.length <= 0) {
      dispatch(replacePopupMsg({ message: `Please enter a tag.`, success: false }));
      dispatch(triggerPopupMsgClear())
  } else {
      await createTag(modalDoc.formID, newTagName)
      const newTags = await getProjectTags()
      dispatch(replaceTags(newTags))
      const newTagList = newTags.find((i) => i.formID === modalDoc.formID)
      setTagList(newTagList.tags)
      setNewTagName('')
  }
}

  const handleRename = async () => {
    await updateForm(modalDoc.formID, 'formName', renamedDoc)
    const templates = await getTemplates()
    dispatch(replaceForms(templates))
    const doc = templates.find(doc => doc.formID === modalDoc.formID)
    setModalDoc(doc)
    setShowRename(false)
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

  const handleUpdateMargins = async (value) => {
    const margin = marginOptions.find(option => option.value === value)
    await updateForm(modalDoc.formID, 'marginTop', margin.top)
    await updateForm(modalDoc.formID, 'marginBottom', margin.bottom)
    await updateForm(modalDoc.formID, 'marginLeft', margin.left)
    await updateForm(modalDoc.formID, 'marginRight', margin.right)
    const docs = await getTemplates()
    const doc = docs.find(doc => doc.formID === modalDoc.formID)
    dispatch(replaceDocInfo(doc))
    dispatch(replaceForms(docs))
    setModalDoc(doc)
    setMargins(value)
  }

  const updateCustomMargins = () => {
    let tempArray = customMargins;

    for (let i = 0; i < 4; i++) {
      if (tempArray[i].value === null) {
        tempArray[i].value = 1;
      }
      if (tempArray[i].value < 0) {  
        dispatch(replacePopupMsg({ message: `Please enter margin values above 0.`, success: false }));
        dispatch(triggerPopupMsgClear())
        revertCustomMargins();
        return;
      }
    }

    for (const margin of tempArray) {
      // if (margin.value !== docInfo[`margin${margin.label}`]) {
        updateForm(modalDoc.formID, `margin${margin.label}`, margin.value);
        // }
      }

    dispatch(replacePopupMsg({ message: `Changes saved!`, success: true }));
    dispatch(triggerPopupMsgClear())
    
  };

  const updateCustomMarginInputs = (value, index) => {
    const tempArray = [...customMargins];
    tempArray[index].value = value; 
    setCustomMargins(tempArray);
  }

  const revertCustomMargins = () => {
    let tempArray = customMargins;

    for (const margin of tempArray) {
      margin.value = modalDoc[`margin${margin.label}`] ? modalDoc[`margin${margin.label}`] : null;
    }
  }

  const handleUpdateCustomMargins = async () => {
    await updateForm(modalDoc.formID, 'marginTop', parseInt(customMargins[0].value) * 72)
    await updateForm(modalDoc.formID, 'marginBottom', parseInt(customMargins[1].value) * 72)
    await updateForm(modalDoc.formID, 'marginLeft', parseInt(customMargins[2].value) * 72)
    await updateForm(modalDoc.formID, 'marginRight', parseInt(customMargins[3].value) * 72)
    const docs = await getTemplates()
    const doc = docs.find(doc => doc.formID === modalDoc.formID)
    dispatch(replaceDocInfo(doc))
    dispatch(replaceForms(docs))
    setModalDoc(doc)
  }

  const scrollViewRef = useRef(null);

  const addTagAndScroll = async (handleAddTag, newTagName) => {
    await handleAddTag(newTagName);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100); 
  };

  const handleLoadVersion = async () => {
    const {elements, template} = await getFormVersion(modalDocID, previewVersion.versionID)
    //console.log("DIMENSIONS", template.height, template.width)
    dispatch(replaceElements(elements))
    dispatch(replaceDocInfo(template))
    if (showDocs) {
      setShowCanvas(true)
      setShowDocs(false)
    }
    setShowModal(false)
    dispatch(replacePopupMsg({ message: `Version loaded!`, success: true }));
    dispatch(triggerPopupMsgClear())
  }

  const handleVersionSelection = async (version) => {
    await updateForm(modalDoc.formID, 'currentVersion', version.versionID);
    await updateForm(modalDoc.formID, 'lastModified', version.createdOn);

    const { template, elements } = await getTemplate(modalDoc.formID);
    const docs = await getTemplates()
    
    setModalElements(elements);
    dispatch(replaceForms(docs));
    dispatch(replaceElements(elements));
    dispatch(replaceDocInfo(template));
		dispatch(replaceAssignList([]));
    
  }
  
  
  const handleAssignList = (role) => {
    const exists = assignList.some((i) => i === role)
    let newAssignList = [...assignList]

    if (exists) {
      newAssignList = assignList.filter((i) => i !== role)
      dispatch(replaceAssignList(newAssignList))
    } else {
      newAssignList = [...assignList, role]
      dispatch(replaceAssignList(newAssignList))
    }
  }

  const handleRemoveAssignee = (role) => {
    let newAssignList = assignList.filter((i) => i !== role)
    dispatch(replaceAssignList(newAssignList))
  }

  const handleReplaceText = async () => {
    if (!findText.length) return
    let newElements = [...elements].map((element) => {
      const labels = Object.keys(element).filter((key) => key.includes('text') || key.includes('label'))
      for (const label of labels) {
        if (element[label].includes(findText)) {
          element = {
            ...element,
            [label]: element[label].replace(findText, replacingText)
          }
        }
      }
      return element
    })
    setReplacedText({before: findText, after: replacingText})
    setReplaceText(true)
    dispatch(replaceElements(newElements))
    setModalElements(newElements)
  }

  const handleSetSurveyDate = (date) => {
    let timestamp = (new Date(date).getTime() / 1000)
    setAssignDueDate(timestamp)

  }

  const returnExportElements = (elements, surveyElements) => {
    return elements.map((element) => {
      const surveyElement = surveyElements.find((i) => i.elementID === element.elementID)
      return `<div
        style="
          position: absolute;
          border: 1px solid black;
          width: ${element.width}px;
          height: ${element.height}px;
          top: ${element.y}px;
          left: ${element.x}px;
        "
      >
        <p>${element.elementType}</p>
      </div>`
    }).join("")
  }

  const handleExport = async () => {
    const canvasWidth = getResponsiveWidth(358)
    const canvasHeight = getResponsiveHeight(463)
    for (const response of exportList) {
      const {elements, template} = await getFormVersion(modalDocID, response.versionID)
      const {survey, elements: surveyElements} = await getSurvey(response.formID, response.versionID, response.userEmail)
      const html = `
        <html>
          <head>
            <link href='https://fonts.googleapis.com/css?family=Poppins' rel='stylesheet'>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
            <style>
              .page {
                width: 10000px;
                height: 10000px;
                background-color: coral;
                position: absolute;
                top: 0px;
                left: 0px;
              }
            </style>
          </head>
          <body>
            <div style="width: 99%; height: 99%; position: absolute; top: 0px; left: 0px; border: 1px solid pink;">
              ${returnExportElements(elements, surveyElements)}
            </div>
          </body>
        </html
      `;
      const { uri } = await Print.printToFileAsync({
        html: html,
        width: 403,
        height: 524,
        margins: {
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
        },
      });
      await shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    }
  }

  const handleEditRule = (key, value) => {
    let rule = repeatRule
    if (key === "freq") {
      const newRule = {
        freq: value,
        dtstart: rule.dtstart,
        interval: rule.interval || 1, // Default interval to 1 if not set
      }
      setRepeatRule(newRule)
      return
    }
    if (key === "byweekday") {
			if (!rule.byweekday || rule.byweekday === undefined) {
				rule[key] =  [value]
			} else {
				rule[key] = rule.byweekday?.some(d => d.weekday === value.weekday) ? rule.byweekday.filter((d) => d.weekday !== value.weekday) : [...rule.byweekday, value]
			}
      if (!rule.byweekday.length) {
        delete rule.byweekday
      }
    } else {
      rule[key] = value
    }
    setRepeatRule(rule)
  } 

  const handleRemoveKey = (key) => {
    const rule = {...repeatRule}
    delete rule[key]
    setRepeatRule(rule)
  }

  const handleLeaveCanvas = () => {
    dispatch(replaceDocInfo({}))
    dispatch(replaceElements([]))
    dispatch(replaceVersions([]))
    setShowModal(false)
    setShowDocs(true)
    setShowTemplatePage(true)
    setShowCanvas(false)
  }



  const styles = StyleSheet.create({
    popup: {
      borderRadius: 7,
      backgroundColor: '#171717',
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
      backgroundColor: '#171717',
      borderRadius: 5,
      borderWidth: 1.35,
      borderColor: 'rgba(204,204,204,0.5)',
      color: '#f1f1f1',
      fontFamily: 'Inter-Regular',
    }

  })
  
  
  
  return {
    modalVersions, setModalVersions,
    modalDoc, setModalDoc,
    modalElements, setModalElements,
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
    showShareTemplate, setShowShareTemplate,
    showTags, setShowTags,
    showRename, setShowRename,
    showArchive, setShowArchive,
    shared, setShared,
    paperSize, setPaperSize,
    margins, setMargins,
    exportList, setExportList,
    exportSelected, setExportSelected,
    renamedDoc, setRenamedDoc,
    showClearTagsPopup, setShowClearTagsPopup,
    newTagName, setNewTagName,
    tagList, setTagList,
    hiddenTextInputRef,
    showCustomMargins, setShowCustomMargins,
    customMargins, setCustomMargins,
    previewVersion, setPreviewVersion,
    showPreviewVersion, setShowPreviewVersion,
    showLoadVersion, setShowLoadVersion,
    showDatePicker, setShowDatePicker,
    assignDueDate, setAssignDueDate,
    showOverwrite, setShowOverwrite,
    showTeammateResponse, setShowTeammateResponse,
    responseElements, setResponseElements,
    responseInfo, setResponseInfo,
    showReassign, setShowReassign,
    replaceRole, setReplaceRole,
    replaceSurveyID, setReplaceSurveyID,
    selectedEvery, setSelectedEvery,
    selectedFrequency, setSelectedFrequency,
    repeatRule, setRepeatRule,
    showAssign, setShowAssign,
    

    sharedWith,
    paperSizes,
    marginOptions,
    repeatOptions,
    frequencyOptions,


    sorter,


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
    handleFavorite,
    handleShare,
    handleRename,
    handleLoadVersion,
    handleSetSurveyDate,
    handleClearTags,
    handleExportPreview,
    handleExport,
    handleSetPaperSize,
    handleChangeOrientation,
    handleUpdateMargins,
    handleUpdateCustomMargins,
    handleReplaceText,
    handleOpenAssign,
    handleLeaveCanvas,
    handleReplaceSurvey,
    handleToggleVersionDropdown,
    handleVersionSelection,
    handleAssignList,
    handleRemoveAssignee,
    handleAssigneeSearch,
    handleToggleRepeatDropdown,
    handleRepeatSelection,
    handleSetRule,
    handleEditRule,
    handleRemoveKey,
    handleMultiAssign,





    styles,
  }
  }
  
  export default useModalHelpers;