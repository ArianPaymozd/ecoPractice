import { useEffect, useState } from "react";
import { Button, Dimensions, Text, 
  TextInput, TouchableOpacity, View,
  StyleSheet 
} from "react-native"

import AddProjAssets from "../components/AddProjAssets"
import Project from "../components/Project";

import { handleCreateProject } from "../helpers/catalogHelpers";
import { gridArea } from "../helpers/layoutHelpers";
import { createFolder, getAAs, getStations } from "../helpers/fetchHelpers";

import { useGlobalState } from "../Context";
import { useUniversalState } from "../../Context";

import EcoCloseX from '../assets/icons/EcoCloseX.svg';
import EcoNewProject from '../assets/icons/EcoNewProject.svg';
import EcoNewFolder from '../assets/icons/EcoNewFolder.svg';
import EcoNewAsset from '../assets/icons/EcoNewAsset.svg';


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
    <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)'}}>
      <View style={{...gridArea(844, 9, [540, 0, 844, 9]), borderWidth: 1, borderColor:'white'}}>
        {showAddAssetState === "" & !creatingFolder ? <>
          {/* <Button title="New Asset" onPress={() => {setSelectingAsset(true)}} /> */}
          <TouchableOpacity onPress={() => setSelectingAsset(true)}>
            <View style={{height: 37, borderWidth: 1, borderColor:'white', flexDirection: 'row', alignItems: 'center'}}>
              <View style={{width: 37, height: '100%', alignItems: 'center', ...styles.closeCreatePageBtn}}>
                <EcoNewAsset height={20}/>
              </View>
              <View style={styles.createPageOption}>
                  <Text style={{...styles.caption}}>New Asset</Text>
              </View>
            </View>
          </TouchableOpacity>
          {/* <Button title="New Folder" onPress={() => setCreatingFolder(true)} /> */}
          <TouchableOpacity onPress={() => setCreatingFolder(true)}>
            <View style={{height: 37, borderWidth: 1, borderColor:'white', flexDirection: 'row', alignItems: 'center'}}>
              <View style={{width: 37, height: '100%', alignItems: 'center', ...styles.closeCreatePageBtn}}>
                  <EcoNewFolder/>
              </View>
              <View style={styles.createPageOption}>
                <Text style={{...styles.caption}}>New Folder</Text>
              </View>
            </View>
          </TouchableOpacity>
          {/* <Button title="New Project" onPress={() => setShowAddAssetState("ecosphere")} /> */}
          <TouchableOpacity onPress={() => setShowAddAssetState("ecosphere")}>
            <View style={{height: 52, borderWidth: 1, borderColor:'white', flexDirection: 'row', alignItems: 'center'}}>
              <View style={{width: 52, height: '100%', alignItems: 'center', ...styles.closeCreatePageBtn}}>
                <EcoNewProject/>
              </View>
              <View style={styles.createPageOption}>
                <Text style={{...styles.caption}}>New Project</Text>
              </View>
            </View>
            </TouchableOpacity>
          <View style={{...gridArea(100, 9, [55, 0, 75, 9]), alignItems: 'center'}}>
            {/* <Button title="Close" onPress={() => setShowCreatePage(false)} /> */}
            <TouchableOpacity 
              style={styles.closeCreatePageBtn} 
              onPress={() => setShowCreatePage(prev => !prev)}
            >
              {/* <Text style={{color: "white", fontSize: 20, height: 54}}>x</Text> */}
              <EcoCloseX />
            </TouchableOpacity>
          </View>
        </> : creatingFolder ? null : <Button title="Back" onPress={() => setShowAddAssetState("")} />}
      </View>
      {showAddAssetState === "" & creatingFolder ? <>
        <TextInput placeholder="Folder Name" style={{borderWidth: 1}} value={newName} onChangeText={setNewName} />
        <Button title="Cancel" onPress={() => setCreatingFolder(false)} />
        <Button title="Create Folder" />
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

const styles = StyleSheet.create({
  closeCreatePageBtn: {
    height: '100%',
    aspectRatio: 1,
    backgroundColor: '#3F3F3F',
    borderRadius: 9999,
    borderWidth: '1px',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createPageOption: {
    height: 35,
    backgroundColor: '#3F3F3F', 
    borderRadius: 6, 
    paddingHorizontal: 20, 
    paddingVertical: 8, 
    marginLeft: 12
  },
  caption: {
    color: '#f1f1f1',
    fontFamily: 'Lato',
    fontSize: 16,
    fontWeight: 500
  },

});


export default CreatePage