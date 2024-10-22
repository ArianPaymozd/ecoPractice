import { Text, View } from "react-native"
import useConsumeHelpers from "./useConsumeHelpers"
import DaysRemaining from "./pages/DaysRemaining"
import ConsumeForm from "./pages/ConsumeForm"
import SubmitResponse from "./popups/SubmitResponse"

const Consume = () => {
  const helpers = useConsumeHelpers()
  const {
    showDaysRemaining, setShowDaysRemaining,
    showForm, setShowForm,
    elements, setElements,
    showSubmitResponse, setShowSubmitResponse,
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
    </>
  )
}

export default Consume