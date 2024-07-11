import { Text, View } from "react-native"
import useCreateHelpers from "./useCreateHelpers"
import Modal from "./Modal/Modal"
import Canvas from "./Canvas/Canvas"
import Templates from "./Templates/Templates"

const Create = () => {
  const helpers = useCreateHelpers()
  const {
    showModal, setShowModal,
    showCanvas, setShowCanvas,
    showTemplatePage, setShowTemplatePage
  } = helpers

  return (
    <>
      {
        showModal && <Modal />
      }
      {
        showCanvas && <Canvas />
      }
      {
        showTemplatePage && <Templates />
      }
    </>
  )
}

export default Create