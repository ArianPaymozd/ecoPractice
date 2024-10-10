import { useState } from "react";
import { useGlobalState } from "../Context";
import { useEffect } from "react";

const useCreateHelpers = () => {

// CONTEXT VALUES
const {
  setPopulateModal,
} = useGlobalState();




// STATE VALUES
const [showModal, setShowModal] = useState(false)
const [showTemplatePage, setShowTemplatePage] = useState(false)
const [showCanvas, setShowCanvas] = useState(false)
const [showDocs, setShowDocs] = useState(false)
const [modalDocID, setModalDocID] = useState(null)



// REFS



// CONSTANTS





// ANIMATIONs





// useEffects

useEffect(() => {
  if (!showModal) {
    setPopulateModal(false)
  }
}, [showModal])





// FUNCTIONS
  




// HANDLERS




    return {
      showModal, setShowModal,
      showTemplatePage, setShowTemplatePage,
      showCanvas, setShowCanvas,
      showDocs, setShowDocs,
      modalDocID, setModalDocID,
    }
}

export default useCreateHelpers;