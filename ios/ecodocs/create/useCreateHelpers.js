import { useState } from "react";
import { useGlobalState } from "../Context";
import { useEffect } from "react";

const useCreateHelpers = () => {

// CONTEXT VALUES
const {
  setPopulateModal,
  showModal, setShowModal,
  showTemplatePage, setShowTemplatePage,
  showCanvas, setShowCanvas,
  showDocs, setShowDocs,
  modalDocID, setModalDocID,
} = useGlobalState();




// STATE VALUES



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