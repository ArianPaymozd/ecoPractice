import { useState } from "react";

const useCreateHelpers = () => {

// CONTEXT VALUES




// STATE VALUES
const [showModal, setShowModal] = useState(false)
const [showTemplatePage, setShowTemplatePage] = useState(false)
const [showCanvas, setShowCanvas] = useState(false)



// REFS

db.users2.find().forEach(function(user) {
  const permission = db.permissions.findOne({email: user.userEmail});
  if (!permission) {
    const updateFields = {
      email: user.userEmail,
    } 
    const orgs = db.roles.find({email: user.userEmail}).toArray()
    for (const org of orgs) {
      updateFields.name = org.name;
      const projects = db.projects2.find({orgCode: org.orgCode}).toArray()
      for (const project of projects) {
        if (org.role === 0) {
          updateFields[project.projectID + "_merge"] = true;
          updateFields[project.projectID + "_create"] = true;
          updateFields[project.projectID + "_edit"] = true;
          updateFields[project.projectID + "_view"] = true;
        } else {
          updateFields[project.projectID + "_merge"] = false;
          updateFields[project.projectID + "_create"] = false;
          updateFields[project.projectID + "_edit"] = false;
          updateFields[project.projectID + "_view"] = true;
        }
      }
    }
    db.permissions.insert(updateFields);
  }
})


// CONSTANTS





// ANIMATIONs





// useEffects





// FUNCTIONS
  




// HANDLERS




    return {
      showModal, setShowModal,
      showTemplatePage, setShowTemplatePage,
      showCanvas, setShowCanvas
    }
}

export default useCreateHelpers;