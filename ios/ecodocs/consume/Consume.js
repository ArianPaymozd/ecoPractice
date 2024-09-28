import { Text, View } from "react-native"
import useConsumeHelpers from "./useConsumeHelpers"
import DaysRemaining from "./pages/DaysRemaining"
import ConsumeForm from "./pages/ConsumeForm"

const Consume = () => {
  const helpers = useConsumeHelpers()
  const {
    showDaysRemaining, setShowDaysRemaining,
    showForm, setShowForm,
    elements, setElements,
  } = helpers
  return (
    <>
      {
        showDaysRemaining && <DaysRemaining useConsumeHelpers={helpers} />
      }
      {
        showForm && <ConsumeForm useConsumeHelpers={helpers} />
      }
    </>
  )
}

export default Consume