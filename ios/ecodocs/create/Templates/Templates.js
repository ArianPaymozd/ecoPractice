import { Text, View } from "react-native"
import useTemplateHelpers from "./useTemplateHelpers"
import TemplateTypeSelection from "./pages/TemplateTypeSelection"
import DocUpload from "./pages/DocUpload"
import TemplateList from "./pages/TemplateList"
import BlankTemplate from "./popups/BlankTemplate"
import ConfirmTemplate from "./pages/ConfirmTemplate"
import Docs from "./pages/Docs/Docs"
import CatagoryPage from "./pages/CatagoryPage"
import { useGlobalState } from "../../Context"

const Templates = ({}) => {

  const helpers = useTemplateHelpers()
  const {
    showTypeSelection, setShowTypeSelection,
    showDocUpload, setShowDocUpload,
    showTemplateList, setShowTemplateList,
    showBlankTemplate, setShowBlankTemplate,
    showConfirmTemplate, setShowConfirmTemplate,
    showCatagoryPage, setShowCatagoryPage,
  } = helpers

  const {
    showDocs, setShowDocs,
  } = useGlobalState()

  return (
    <>
      {
        showTypeSelection && <TemplateTypeSelection useTemplateHelpers={helpers} />
      }
      {
        showDocs && <Docs useTemplateHelpers={helpers} />
      }
      {
        showDocUpload && <DocUpload useTemplateHelpers={helpers} />
      }
      {
        showTemplateList && <TemplateList useTemplateHelpers={helpers} />
      }
      {
        showBlankTemplate && <BlankTemplate useTemplateHelpers={helpers}/>
      }
      {
        showConfirmTemplate && <ConfirmTemplate useTemplateHelpers={helpers} />
      }
      {
        showCatagoryPage && <CatagoryPage useTemplateHelpers={helpers} />
      }
    </>
  )
}

export default Templates