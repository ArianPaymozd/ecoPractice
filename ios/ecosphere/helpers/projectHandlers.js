import { deleteFromAWS } from "./awsHelpers"
import { deleteAA, deleteProject, deleteStation, getProjects, updateProject } from "./fetchHelpers"

export const redirect = async (path, projectID, subProjectID, projectName, firstName, lastName) => {
    // const cipher = new Cipher()
    // const dataString = `${userEmail} ${subProjectID}`
    // const cipherizedString = await cipher.cipherize(dataString, 'ecoscan')
    // path += cipherizedString

    // window.location = path
    localStorage.setItem('projectID', projectID)
    localStorage.setItem('projectName', projectName)
    localStorage.setItem('subProjectID', subProjectID)
    localStorage.setItem('firstName', firstName)
    localStorage.setItem('lastName', lastName)
    window.location = path
}

export const handleOpen = (animateDropdown, animate, cardProjectID, projectID) => {
    if (cardProjectID !== projectID) {
        animateDropdown.start({transform: 'rotate(0deg)'})
        animate({height: '3em', opacity: 1})
    } else {
        animateDropdown.start({transform: 'rotate(180deg)'})
        animate({height: '18em', opacity: 1})
    }
}


export const handleDeleteProject = async (cardProjectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject) => {
    await deleteProject(cardProjectID)
    for (const i in projectAAs[cardProjectID]) {
          await handleDeleteAA(i, true, projectAAs, cardProjectID)
    }
    for (const i in projectStations[cardProjectID]) {
          await handleDeleteStation(i, true, projectStations, cardProjectID, )
    }
    const projects = await getProjects(orgCode)
      setProjects(projects[0].projObj);
      setFiltered(projects[0].projObj);
      handleSelectedProject(projects[0].projObj.length ? projects[0].projObj[0].projectID : "")
};

export const handleUpdateProject = async (idx, name, filtered) => {
    const project = filtered[idx]
    project.projectName = name
    await updateProject(project)
}

export const handleDeleteAA = async (idx, group, projectAAs, cardProjectID, getProjectAAs) => {
    await deleteAA(projectAAs[idx].aaID)
    await deleteFromAWS(process.env.REACT_APP_ECOSCAN_BUCKET, process.env.REACT_APP_ECOSCAN_REGION, cardProjectID, projectAAs[idx].aaID)
    group !== true && getProjectAAs(cardProjectID)
}

export const handleDeleteStation = async (idx, group, projectStations, cardProjectID, getProjectStations) => {
    await deleteStation(projectStations[idx].stationID)
    try {
        await deleteFromAWS(process.env.REACT_APP_ECOSNAP_BUCKET, process.env.REACT_APP_ECOSNAP_REGION, cardProjectID, projectStations[idx].stationID)
    } catch (err) {
        console.log(err)
    }
    
    group !== true && getProjectStations(cardProjectID)
}

export const handleCreate = (app, setSelectedApp, setShowCreatePage) => {
    setSelectedApp(app)
    setShowCreatePage(true)
}

