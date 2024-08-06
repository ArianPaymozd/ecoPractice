import { Text, View } from "react-native"
import useCreateHelpers from "./useCreateHelpers"
import Modal from "./Modal/Modal"
import Canvas from "./Canvas/Canvas"
import Templates from "./Templates/Templates"
import { useGlobalState } from "../Context"
import InitialLoading from "./InitialLoading/InitalLoading"

const Create = () => {
  const {
    showLoading
  } = useGlobalState()
  const helpers = useCreateHelpers()
  const {
    showModal, setShowModal,
    showCanvas, setShowCanvas,
    showTemplatePage, setShowTemplatePage
  } = helpers

  return (
    
    <>
      {
        showLoading && <InitialLoading useCreateHelpers={helpers}/>
      }
      {
        showTemplatePage && <Templates useCreateHelpers={helpers}/>
      }
      {
        showCanvas && <Canvas />
      }
      {
        showModal && <Modal />
      }
    </>
  )
}

export default Create