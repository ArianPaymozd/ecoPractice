import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";
import Fuse from 'fuse.js';
import { useDispatch } from "react-redux";
import { replaceDocInfo, replaceElements, replaceTags, replaceVersions } from "../../slices/docsDataSlice";
import { replaceForms } from "../../../slices/globalDataSlice";
import { replaceDocsCreateType } from "../../../slices/globalValuesSlice";

const useTemplateHelpers = () => {

  // CONTEXT VALUES
  const {
    orgCode,
    forms,
    isTablet, 
    getResponsiveTabletWidth,
    getResponsiveTabletHeight,
    docsCreateType,
  } = useUniversalState()
  const {
    docInfo,
    mostUsedTags, setMostUsedTags,
    tags,
    setShowCanvas,
    setShowTemplatePage,
    setModalDocID,
    setShowDocs,
  } = useGlobalState()


  const {
    createForm,
    getTemplates,
    useTemplate,
    getTemplate,
    getVersions,
    getProjectTags  
  } = useFetchHelpers()
  
  const dispatch = useDispatch()
  
  
  // STATE VALUES
  const [displayForms, setDisplayForms] = useState([...forms].sort((a, b) => b.lastModified - a.lastModified))
  const [showTypeSelection, setShowTypeSelection] = useState(true)
  const [showDocUpload, setShowDocUpload] = useState(false)
  const [showTemplateList, setShowTemplateList] = useState(false)
  const [showBlankTemplate, setShowBlankTemplate] = useState(false)
  const [showConfirmTemplate, setShowConfirmTemplate] = useState(false)
  const [templateListState, setTemplateListState] = useState('global')
  const [uploadDocInfo, setShowDocUploadInfo] = useState(null)
  const [globalTemplates, setGlobalTemplates] = useState(null)
  const [orgTemplates, setOrgTemplates] = useState(null)
  const [favoriteTemplates, setFavoriteTemplates] = useState(null)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [searchingTemplates, setSearchingTemplates] = useState(false)
  const [templateSearchValue, setTemplateSearchValue] = useState('')
  const [showCatagoryPage, setShowCatagoryPage] = useState(false)
  const [selectedCatagory, setSelectedCatagory] = useState(null)
  const [newDocName, setNewDocName] = useState('')
  const [newDocInfo, setNewDocInfo] = useState(null)

  
  
  // REFS
  
  
  
  
  // CONSTANTS
  const fuseTemplate = new Fuse(
    forms.filter((project) => project.archived !== true),
    {
      keys: ["formName"],
    }
  );


  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    if (docsCreateType === 'template') {
      setShowTypeSelection(false)
      setShowTemplateList(true)
    }
    if (docsCreateType === 'blank') {
      setShowTypeSelection(false)
      handleCreateDoc('Untitled Document')
    }
  }, [])

  useEffect(() => {
    let favorites = []
    let org = []
    let global = {
      [mostUsedTags[0].tag]: [],
      [mostUsedTags[1].tag]: [],
      [mostUsedTags[2].tag]: [],
      "other": []
    }
    for (const form of forms.filter((project) => project.archived !== true)) {
      if (selectedTemplate && form.formID === selectedTemplate.formID) {
        setSelectedTemplate(form)
      }
      if (form.favorite) {
        favorites.push(form)
      }
      if ((form.shared === 1 || form.shared === 3) && form.orgCode === orgCode) {
        org.push(form)
      }
      if (form.shared === 2 || form.shared === 3) {

        const formTags = tags.find(i => i && i.formID === form.formID) === undefined ? [] : tags.find(i => i.formID === form.formID).tags
        let addedToOther = false
        for (const tag of formTags) {
          if (tag === mostUsedTags[0].tag) {
            global[mostUsedTags[0].tag].push(form)
          }
          if (tag === mostUsedTags[1].tag) {
            global[mostUsedTags[1].tag].push(form)
          }
          if (tag === mostUsedTags[2].tag) {
            global[mostUsedTags[2].tag].push(form)
            addedToOther = true
          }
          if (tag !== mostUsedTags[0].tag && tag !== mostUsedTags[1].tag && tag !== mostUsedTags[2].tag && !addedToOther) {
            global["other"].push(form)
          }
        }
        if (formTags.length === 0) {
          global["other"].push(form)
        }
      }

    }
    setFavoriteTemplates(favorites)
    setOrgTemplates(org)
    setGlobalTemplates(global)
  }, [JSON.stringify(forms)])
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
    const handleDocSearch = (value) => {
      setTemplateSearchValue(value)
      const result = value.length > 0 ? fuseTemplate.search(value) : forms;
      const filtered = result.filter(i => {
        const item = value.length > 0 ? i.item : i;
        if (templateListState === 'favorites') {
          return item.favorite
        } else if (templateListState === 'org') {
          return item.shared <= 1 || item.shared === 3
        } else if (templateListState === 'global') {
          return item.shared === 2 || item.shared === 3
        }
      })
      const res = filtered.map(i => value.length > 0 ? i.item : i)
      if (templateListState === 'favorites') {
        setFavoriteTemplates(res)
      }
      if (templateListState === 'org') {
        setOrgTemplates(res)
      }
      if (templateListState === 'global') {
        const newGlobal = {
          [mostUsedTags[0].tag]: [],
          [mostUsedTags[1].tag]: [],
          [mostUsedTags[2].tag]: [],
          "other": []
        }
        for (const form of res) {
          const formTags = tags.find(i => i.formID === form.formID).tags
          let addedToOther = false
          for (const tag of formTags) {
            if (tag === mostUsedTags[0].tag) {
              newGlobal[mostUsedTags[0].tag].push(form)
            }
            if (tag === mostUsedTags[1].tag) {
              newGlobal[mostUsedTags[1].tag].push(form)
            }
            if (tag === mostUsedTags[2].tag) {
              newGlobal[mostUsedTags[2].tag].push(form)
              addedToOther = true
            }
            if (tag !== mostUsedTags[0].tag && tag !== mostUsedTags[1].tag && tag !== mostUsedTags[2].tag && !addedToOther) {
              newGlobal["other"].push(form)
            }
          }
        }
        setGlobalTemplates(newGlobal)
      }
    }

    const handleSelectDocument = async() => {
      const doc = await DocumentPicker.getDocumentAsync()
      setNewDocInfo(doc)
      setShowDocUpload(true)
    }

    const handleCreateDoc = async (name = null) => {
      if (name === null) {
        name = newDocName
      }
      const newID = await createForm(name)
      const templates = await getTemplates()
      const versions = await getVersions(newID)
      const {template, elements} = await getTemplate(newID)
      const tags = await getProjectTags()
      dispatch(replaceTags(tags))
      dispatch(replaceVersions(versions))
      dispatch(replaceForms(templates))
      dispatch(replaceElements(elements))
      dispatch(replaceDocInfo(template))
      setModalDocID(newID)
      setShowCanvas(true)
      setShowTemplatePage(false)
      setShowBlankTemplate(false)
      setShowDocs(false)
    }


    const handleSelectTemplate = async (chosen) => {
      const newID = await useTemplate(chosen.formID)
      const templates = await getTemplates()
      const versions = await getVersions(newID)
      const {template, elements} = await getTemplate(newID)
      const tags = await getProjectTags()
      dispatch(replaceTags(tags))
      dispatch(replaceVersions(versions))
      dispatch(replaceForms(templates))
      dispatch(replaceElements(elements))
      dispatch(replaceDocInfo(template))
      setModalDocID(newID)
      setShowCanvas(true)
      setShowTemplatePage(false)
    }

    const handleSelectCatagory = (catagory) => {
      setSelectedCatagory(catagory)
      setShowCatagoryPage(true)
    }


    const styles = StyleSheet.create({
      whiteBorder: {
        borderColor: '#cccccc', 
        borderRadius: 5, 
        borderWidth: isTablet ? getResponsiveTabletHeight(1.25) : 1.25
      },

      headerText: {
        fontFamily: 'Poppins-SemiBold',
        color: '#f1f1f1',
      },

      subText: {
        fontFamily: 'Poppins-Regular',
        color: '#cccccc',
      },

      whiteText: {
        fontFamily: 'Poppins-Medium',
        color: '#cccccc',
      },

      cancelButton: {
        borderRadius: 9999,
        borderWidth: 1.5, 
        borderColor: '#707070',
        justifyContent: 'center',
        alignItems: 'center',
      },

      fillButton: {
        borderRadius: 9999,
        justifyContent: 'center',
        alignItems: 'center',
      },

      buttonText: {
        fontFamily: 'Poppins-Bold',
        color: '#f1f1f1',
      },

    })
  
  
  
      return {
        showTypeSelection, setShowTypeSelection,
        showDocUpload, setShowDocUpload,
        showTemplateList, setShowTemplateList,
        showBlankTemplate, setShowBlankTemplate,
        showConfirmTemplate, setShowConfirmTemplate,
        newDocName, setNewDocName,
        templateListState, setTemplateListState,
        favoriteTemplates, setFavoriteTemplates,
        orgTemplates, setOrgTemplates,
        globalTemplates, setGlobalTemplates,
        selectedTemplate, setSelectedTemplate,
        displayForms, setDisplayForms,
        templateSearchValue, setTemplateSearchValue,
        searchingTemplates, setSearchingTemplates,
        showCatagoryPage, setShowCatagoryPage,
        selectedCatagory, setSelectedCatagory,



        handleSelectDocument,
        handleCreateDoc,
        handleSelectTemplate,
        handleDocSearch,
        handleSelectCatagory,


        styles,
      }
  }
  
  export default useTemplateHelpers;