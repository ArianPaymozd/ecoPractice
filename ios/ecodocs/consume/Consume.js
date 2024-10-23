import { Text, View } from "react-native"
import useConsumeHelpers from "./useConsumeHelpers"
import DaysRemaining from "./pages/DaysRemaining"
import ConsumeForm from "./pages/ConsumeForm"
import SubmitResponse from "./popups/SubmitResponse"
import DrawPage from "./pages/DrawPage/DrawPage"

const Consume = () => {
  const helpers = useConsumeHelpers()
  const {
    showDaysRemaining, setShowDaysRemaining,
    showForm, setShowForm,
    elements, setElements,
    showSubmitResponse, setShowSubmitResponse,
    showDrawPage, setShowDrawPage,
  } = helpers
  return (
    <>
      {
        showDaysRemaining && <DaysRemaining useConsumeHelpers={helpers} />
      }
      {
        showForm && <ConsumeForm useConsumeHelpers={helpers} />
      }
      {
        showSubmitResponse && <SubmitResponse useConsumeHelpers={helpers} />
      }
      {
        showDrawPage && <DrawPage useConsumeHelpers={helpers} />
      }
    </>
  )
}

export default Consume