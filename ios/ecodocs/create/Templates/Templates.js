import { Text, View } from "react-native"
import useTemplateHelpers from "./useTemplateHelpers"
import TemplateTypeSelection from "./pages/TemplateTypeSelection"
import DocUpload from "./pages/DocUpload"
import TemplateList from "./pages/TemplateList"
import BlankTemplate from "./popups/BlankTemplate"
import ConfirmTemplate from "./pages/ConfirmTemplate"

const Templates = ({useCreateHelpers}) => {

  const helpers = useTemplateHelpers(useCreateHelpers)
  const {
    showTypeSelection, setShowTypeSelection,
    showDocUpload, setShowDocUpload,
    showTemplateList, setShowTemplateList,
    showBlankTemplate, setShowBlankTemplate,
    showConfirmTemplate, setShowConfirmTemplate,
  } = helpers

  return (
    <>
      {
        showTypeSelection && <TemplateTypeSelection useTemplateHelpers={helpers} />
      }
      {
        showDocUpload && <DocUpload useTemplateHelpers={helpers} />
      }
      {
        showTemplateList && <TemplateList useTemplateHelpers={helpers} />
      }
      {
        showBlankTemplate && <BlankTemplate useTemplateHelpers={helpers} useCreateHelpers={useCreateHelpers} />
      }
      {
        showConfirmTemplate && <ConfirmTemplate useTemplateHelpers={helpers} />
      }
    </>
  )
}

export default Templates