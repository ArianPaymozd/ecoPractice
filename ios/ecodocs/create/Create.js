import { Text, View } from "react-native"
import useCreateHelpers from "./useCreateHelpers"
import useCanvasHelpers from "./Canvas/useCanvasHelpers"
import Modal from "./Modal/Modal"
import Canvas from "./Canvas/Canvas"
import Templates from "./Templates/Templates"
import { useGlobalState } from "../Context"
import InitialLoading from "./InitialLoading/InitalLoading"
import Leaving from "../global/Leaving"

const Create = () => {
  const {
    showLoading,
    showLeaving,
  } = useGlobalState()
  const helpers = useCreateHelpers()
  
  const {
    showModal, setShowModal,
    showCanvas, setShowCanvas,
    showTemplatePage, setShowTemplatePage,
    showDocs, setShowDocs,
  } = helpers

  const canvasHelpers = useCanvasHelpers(helpers)

  return (
    
    <>
      {
        showLoading && <InitialLoading useCreateHelpers={helpers}/>
      }
      {
        showTemplatePage && <Templates useCreateHelpers={helpers}/>
      }
      {
        showCanvas && <Canvas useCreateHelpers={helpers} />
      }
      {
        showModal && <Modal useCreateHelpers={helpers} useCanvasHelpers={canvasHelpers} />
      }
    </>
  )
}

export default Create