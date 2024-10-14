import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";
import Fuse from 'fuse.js';

const useTemplateHelpers = (useCreateHelpers) => {

  // CONTEXT VALUES
  const {
    orgCode,
    forms, setForms,
    setPopupMsgState,
    setClearPopupState,
  } = useUniversalState()
  const {
    docInfo, setDocInfo
  } = useGlobalState()

  const {
    setShowCanvas,
    setShowTemplatePage,
  } = useCreateHelpers

  const {
    createForm,
    getTemplates,
    updateForm
  } = useFetchHelpers()
  
  
  
  
  // STATE VALUES
  const [displayForms, setDisplayForms] = useState(forms.sort((a, b) => b.lastModified - a.lastModified))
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
    let favorites = []
    let org = []
    let global = []
    for (const form of forms.filter((project) => project.archived !== true)) {
      if (selectedTemplate && form.formID === selectedTemplate.formID) {
        setSelectedTemplate(form)
      }
      if (form.favorite) {
        favorites.push(form)
      }
      if (form.shared <= 1 || form.shared === 3) {
        org.push(form)
      }
      if (form.shared === 2 || form.shared === 3) {
        global.push(form)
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
        setGlobalTemplates(res)
      }
    }

    const handleSelectDocument = async() => {
      const doc = await DocumentPicker.getDocumentAsync()
      setNewDocInfo(doc)
      setShowDocUpload(true)
    }

    const handleCreateDoc = async () => {
      await createForm(newDocName)
      const templates = await getTemplates()
      setForms(templates)
      setShowBlankTemplate(false)
    }


    const handleSelectTemplate = (template) => {
      setDocInfo(template)
      setShowCanvas(true)
      setShowTemplatePage(false)
    }


    const styles = StyleSheet.create({
      whiteBorder: {
        borderColor: '#cccccc', 
        borderRadius: 9, 
        borderWidth: 1.25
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



        handleSelectDocument,
        handleCreateDoc,
        handleSelectTemplate,
        handleDocSearch,


        styles,
      }
  }
  
  export default useTemplateHelpers;