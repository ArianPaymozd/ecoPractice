import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';
import { useGlobalState } from "../../Context";
import { useUniversalState } from "../../../Context";
import useFetchHelpers from "../../useFetchHelpers";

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
  
  
  
  
  
  // ANIMATIONs
  
  
  
  
  
  // useEffects
  useEffect(() => {
    let favorites = []
    let org = []
    let global = []
    for (const form of forms) {
      if (selectedTemplate && form.formID === selectedTemplate.formID) {
        setSelectedTemplate(form)
      }
      if (form.favorite) {
        favorites.push(form)
      }
      if (form.orgCode === orgCode) {
        org.push(form)
      } else {
        global.push(form)
      }
    }
    setFavoriteTemplates(favorites)
    setOrgTemplates(org)
    setGlobalTemplates(global)
    console.log(forms)
  }, [JSON.stringify(forms)])
  
  
  
  
  
  // FUNCTIONS
    
  
  
  
  
  // HANDLERS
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



        handleSelectDocument,
        handleCreateDoc,
        handleSelectTemplate,


        styles,
      }
  }
  
  export default useTemplateHelpers;