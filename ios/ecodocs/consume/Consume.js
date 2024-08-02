import { Text, View } from "react-native"
import useConsumeHelpers from "./useConsumeHelpers"
import DaysRemaining from "./pages/DaysRemaining"
import ConsumeForm from "./pages/ConsumeForm"

const Consume = () => {
  const helpers = useConsumeHelpers()
  const {
    showDaysRemaining, setShowDaysRemaining,
    showConsumeForm, setShowConsumeForm
  } = helpers
  return (
    <>
      {
        showDaysRemaining && <DaysRemaining useConsumeHelpers={helpers} />
      }
      {
        showConsumeForm && <ConsumeForm useConsumeHelpers={helpers} />
      }
    </>
  )
}

export default Consume