import { useUniversalState } from "./Context"
import Ecosnap from "./ecosnap"
import Ecosphere from "./ecosphere/Ecosphere"

const RenderApp = () => {
  const {appState} = useUniversalState()
  const renderApp = () => {
    switch (appState) {
      case 0:
        return <Ecosphere />
      case 1: 
        return <Ecosnap />
    }
  }
    return (
        <>
        {renderApp()}
        </>
    )
}

export default RenderApp