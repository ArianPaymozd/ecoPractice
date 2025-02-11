import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import { useGlobalState } from "../../../../Context";
import { useUniversalState } from "../../../../../Context";
import useFetchHelpers from "../../../../useFetchHelpers";
import Fuse from 'fuse.js';
import { useDispatch } from "react-redux";
import { replaceDocInfo, replaceElements, replaceVersions } from "../../../../slices/docsDataSlice";
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice";

const useDocHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    orgCode,
    forms,
  } = useUniversalState()
  const {
    tags,
  } = useGlobalState()

  const {
    setShowCanvas,
    setShowTemplatePage,
    setModalDocID,
    setShowDocs,
    setShowModal
  } = useCreateHelpers

  const {
    getVersions,
    getTemplate
  } = useFetchHelpers()
  
  const dispatch = useDispatch()
  
  
  // STATE VALUES
  const [displayForms, setDisplayForms] = useState([...forms].sort((a, b) => b.lastModified - a.lastModified))
  const [tagForms, setTagForms] = useState(null)
  const [showFilterTags, setShowFilterTags] = useState(false)
  const [showCreateDoc, setShowCreateDoc] = useState(false)
  const [filterTags, setFilterTags] = useState([])
  const [filterTagName, setFilterTagName] = useState('')
  const [docSearchValue, setDocSearchValue] = useState('')
  const [sortState, setSortState] = useState('lastModified')
  const [expandedTag, setExpandedTag] = useState(null)
  const [showExpandedTag, setShowExpandedTag] = useState(false)

  
  
  // REFS
  
  
  
  
  // CONSTANTS
  const fuseDoc = new Fuse(
    [...forms].filter((project) => project.archived !== true),
    {
      keys: ["formName"],
    }
  );

  const sorts = {
    lastModified: (a, b) => b.lastModified - a.lastModified,
    oldest: (a, b) => a.lastModified - b.lastModified,
  }

  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    if (filterTags.length === 0) {
      setDisplayForms([...forms].sort((a, b) => b.lastModified - a.lastModified))
    }
  }, [JSON.stringify(filterTags), JSON.stringify(forms)])

  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
  const handleExpandTag = (tag) => {
    const newTagForms = [...forms].filter(i => tags.find(t => t && t.formID === i.formID)?.tags.includes(tag))
    setTagForms(newTagForms)
    setExpandedTag(tag)
    setShowExpandedTag(true)
  }

  const handleDocSearch = (name) => {
    setDocSearchValue(name)
    const result = name.length > 0 ? fuseDoc.search(name) : forms;
    const newDisplay = [];
    for (const i of result) {
      const item = name.length > 0 ? i : { item: i };
      const formTags = tags.find(i => i && i.formID === item.item.formID)?.tags || []
      if (filterTags.every(tag => formTags.some(i => i.toLowerCase() === tag.toLowerCase()))) {
        newDisplay.push(item.item)
      }
    }
    setDisplayForms(newDisplay.sort((a, b) => b.lastModified - a.lastModified));
  };

  const handleShowModal = async (formID) => {
    dispatch(replaceDocInfo({}))
    setModalDocID(formID)
    setShowModal(true)
  }

  const handleEditFilterTags = (type, tag = filterTagName) => {
    const newTags = type === 'add' ? [...filterTags, filterTagName] : filterTags.filter(t => t !== tag)
    if (filterTags.some(i => i.toLowerCase() === tag.toLowerCase()) && type === "add") {
      dispatch(replacePopupMsg({ message: `Tag already exists.`, success: false }));
      dispatch(triggerPopupMsgClear());
    } else if (tag.length <= 0 && type === "add") {
        dispatch(replacePopupMsg({ message: `Please enter a tag.`, success: false }));
        dispatch(triggerPopupMsgClear());
    } else {
      setFilterTags(newTags)
      const newDisplay = []
      for (const form of forms) {
        const formTags = tags.find(i => i && i.formID === form.formID)?.tags || []
        if (newTags.every(tag => formTags.some(i => i.toLowerCase() === tag.toLowerCase()))) {
          newDisplay.push(form)
        }
      }
      setDisplayForms(newDisplay.sort((a, b) => b.lastModified - a.lastModified))
    }
    setFilterTagName('')
  }

  const handleSelectDoc = async (formID) => {
    const versions = await getVersions(formID)
    dispatch(replaceVersions(versions))
    const {template, elements} = await getTemplate(formID)
    dispatch(replaceElements(elements))
    dispatch(replaceDocInfo(template))
    setModalDocID(formID)
    setShowCanvas(true)
    setShowTemplatePage(false)
    setShowDocs(false)
  }

  
  
  
      return {
        displayForms, setDisplayForms,
        filterTags, setFilterTags,
        filterTagName, setFilterTagName,
        showFilterTags, setShowFilterTags,
        docSearchValue, setDocSearchValue,
        sortState, setSortState,
        showCreateDoc, setShowCreateDoc,
        tagForms, setTagForms,
        expandedTag, setExpandedTag,
        showExpandedTag, setShowExpandedTag,



        sorts,



        handleShowModal,
        handleEditFilterTags,
        handleDocSearch,
        handleSelectDoc,
        handleExpandTag,
      }
  }
  
  export default useDocHelpers;