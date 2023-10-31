import { Button, Dimensions, Text, TextInput, TouchableOpacity, View } from "react-native"
import AddProjAssets from "../components/AddProjAssets"
import { handleCreateProject } from "../helpers/catalogHelpers";
import { useGlobalState } from "../Context";
import { useEffect, useState } from "react";
import { gridArea } from "../helpers/layoutHelpers";
import Project from "../components/Project";
import { createFolder, getAAs, getStations } from "../helpers/fetchHelpers";
import { useUniversalState } from "../../Context";

const CreatePage = () => {
  const {
    setProjects,
    setFiltered,
    showCreatePage,
    setShowCreatePage,
    orgCode,
    setShowAddAssetState,
    showAddAssetState,
    selectedApp,
    filtered,
    getOrgFolders
  } = useGlobalState();
  const {projectID, setProjectID} = useUniversalState()
  const [newName, setNewName] = useState("")
  const [newFolder, setNewFolder] = useState("")
  const [newClient, setNewClient] = useState("")
  const [newNumber, setNewNumber] = useState("")
  const [listView, setListView] = useState(false)
  const [selectingAsset, setSelectingAsset] = useState(false)
  const [selectedProjectID, setSelectedProjectID] = useState("")
  const [stations, setStations] = useState([])
  const [creatingFolder, setCreatingFolder] = useState(false)
  const [AAs, setAAs] = useState([])
  useEffect(() => {
    if (projectID.length) {
      handleSelectedProject(projectID)
    }
    if (selectedApp.length) {
      setShowAddAssetState(selectedApp)
    }
  }, [projectID])


  const deviceHeight = Dimensions.get('window').height;
  const deviceWidth = Dimensions.get('window').width;



  const getProjectAAs = async (projectID) => {
    const aas = await getAAs(projectID)
    setAAs(aas.length ? aas[0].projObj : [])
  }

  const getProjectStations = async (projectID) => {
    const stations = await getStations(projectID)
    setStations(stations.length ? stations[0].projObj : [])
  }

  const handleSelectedProject = async (projectID) => {
    setSelectedProjectID(projectID)
    await getProjectAAs(projectID)
    await getProjectStations(projectID)
    // await getProjectDocs(projectID)
  }

  const handleCreateFolder = async () => {
    await createFolder(orgCode, newFolder)
    await getOrgFolders(orgCode)
  }


  const renderProjects = () => {
    return filtered.map((project, idx) => {
      const rowStart = listView ? idx * 6 + idx + 6 : (Math.floor((idx) / 2) * 7) + Math.floor((idx) / 2) + 6
      const colStart = idx % 2 === 0 ? 1 : 5
      const rowEnd = listView ? rowStart + 6 : (Math.floor((idx) / 2) * 7 + 7) + Math.floor((idx) / 2) + 6
      const colEnd = idx % 2 === 0 ? 4 : 8
      return (
        <TouchableOpacity onPress={() => handleSelectedProject(project.projectID)} key={idx} style={{...gridArea(40, 9, [rowStart, listView ? 1 : colStart, rowEnd, listView ? 8 : colEnd])}}>
          <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
        </TouchableOpacity >
      )
    })
  }


  return (
    <View style={{ height: deviceHeight / 3, width: deviceWidth, position: 'absolute', bottom: showCreatePage ? 0 : -deviceHeight / 3, backgroundColor: 'gray' }}>
      {showAddAssetState === "" & !creatingFolder ? <>
        <Button title="Close" onPress={() => setShowCreatePage(false)} />
        <Button title="New Project" onPress={() => setShowAddAssetState("ecosphere")} />
        <Button title="New Folder" onPress={() => setCreatingFolder(true)} />
        <Button title="New Asset" onPress={() => {setSelectingAsset(true)}} />
      </> : creatingFolder ? null : <Button title="Back" onPress={() => setShowAddAssetState("")} />}
      {showAddAssetState === "" & creatingFolder ? <>
        <TextInput placeholder="Folder Name" style={{borderWidth: 1}} value={newFolder} onChangeText={setNewFolder} />
        <Button title="Cancel" onPress={() => setCreatingFolder(false)} />
        <Button title="Create Folder" onPress={() => handleCreateFolder()} />
      </> : null}
      {showAddAssetState === "ecosphere" ? <>
        <TextInput placeholder="Project Name" style={{borderWidth: 1}} value={newName} onChangeText={setNewName} />
        <TextInput placeholder="Project Client" style={{borderWidth: 1}} value={newClient} onChangeText={setNewClient} />
        <TextInput placeholder="Project Number" style={{borderWidth: 1}} value={newNumber} onChangeText={setNewNumber} />
        <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode, newClient, newNumber)} />
      </> : null}
      {!selectedProjectID.length && selectingAsset ? 
      <View style={{ height: deviceHeight * .8, width: deviceWidth, position: 'absolute', bottom: showCreatePage ? 0 : -deviceHeight * .8, backgroundColor: 'gray' }}>
        <Button title="Back" onPress={() => {setSelectingAsset(false)}}/>
        {renderProjects()}
      </View>
      : null}
      {selectedProjectID && selectingAsset && !showAddAssetState.length ?
        <View style={{ height: deviceHeight * .8, width: deviceWidth, position: 'absolute', bottom: showCreatePage ? 0 : -deviceHeight * .8, backgroundColor: 'gray' }} >
          <Button title="Back" onPress={() => setSelectedProjectID("")} />
          <TouchableOpacity onPress={() => setShowAddAssetState("ecoscan")} style={{...gridArea(40, 9, [5, 1, 10, 4]), backgroundColor: "blue"}}>
            <Text>ecoScan</Text>
            <Text>Assets {AAs.length}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowAddAssetState("ecosnap")} style={{...gridArea(40, 9, [5, 5, 10, 8]), backgroundColor: "purple"}}>
            <Text>ecoSnap</Text>
            <Text>Assets {stations.length}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{...gridArea(40, 9, [11, 1, 16, 4]), backgroundColor: "yellow"}}>
            <Text>ecoDocs</Text>
            <Text>Assets {stations.length}</Text>
          </TouchableOpacity>
        </View>
       : null
      }
      {selectedProjectID.length && showAddAssetState.length ?
      <>
        <AddProjAssets 
          app='ecosnap'
          display={
            showAddAssetState === 'ecosnap' 
            ? 'block'
            : 'none'
          } 
          toggleHandler={setShowAddAssetState}
        />
        <AddProjAssets 
          app='ecoscan'
          display={
            showAddAssetState === 'ecoscan' 
            ? 'block'
            : 'none'
          } 
          toggleHandler={setShowAddAssetState}
        />
      </>
      : null}
    </View>
  )
}

export default CreatePage