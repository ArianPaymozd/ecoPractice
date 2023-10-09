import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { Button, Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { checkOrg, getProjects } from '../helpers/fetchHelpers';
import Project from '../components/Project';
import { handleCreateProject } from '../helpers/catalogHelpers';
import SubProject from '../components/SubProject';
import AddProject from '../components/AddProject';
import AddProjAssets from '../components/AddProjAssets';
import Fuse from "fuse.js"
import AppStyles from "../sass/App.scss"
import { useSpring, animated } from '@react-spring/native';
import { gridPosition } from '../../styleMixins';
import { gridArea } from '../helpers/layoutHelpers';
import DropDownPicker from 'react-native-dropdown-picker';

const Catalog = (props) => {
  const {
    projects,
    setPageState,
    setProjects,
    filtered,
    setFiltered,
    userEmail,
    showCreatePage,
    setShowCreatePage,
    projectID,
    setProjectID,
    getProjectAAs,
    getProjectStations,
    setSelectedApp,
    selectedApp,
    orgCode,
    projectAAs,
    projectStations,
    orgs,
    firstName,
    lastName,
    setOrgCode,
    setOrgs,
    setLicense,
    setFilteredAAs,
    setFilteredStations,
    filteredStations,
    filteredAAs,
    license,
    projectDocs,
    filteredDocs,
    setFilteredDocs,
    getProjectDocs,
  } = useGlobalState();
  const [showModal, setShowModal] = useState(false)
  const [showText, setShowText] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(false)
  const [listView, setListView] = useState(false)
  const [showAddAssetState, setShowAddAssetState] = useState("")
  const [newName, setNewName] = useState("")
  const [newClient, setNewClient] = useState("")
  const [newNumber, setNewNumber] = useState("")
  const [sortState, setSortState] = useState("")
  const [projectSearch, setProjectSearch] = useState("")
  const [aaSearch, setAASearch] = useState("")
  const [stationSearch, setStationSearch] = useState("")
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('projects');
  const [omnibarHoverState, setOmnibarHoverState] = useState(null);
  const animatedStyle = useSpring({
    opacity: showText ? 1 : 0
  })
  const fuseOptions = {
    // isCaseSensitive: false,
    // includeScore: false,
    // shouldSort: true,
    // includeMatches: false,
    // findAllMatches: false,
    // minMatchCharLength: 1,
    // location: 0,
    // threshold: 0.6,
    // distance: 100,
    // useExtendedSearch: false,
    // ignoreLocation: false,
    // ignoreFieldNorm: false,
    // fieldNormWeight: 1,
    keys: [
        "projectName",
        "aaName",
        "stationName"
    ]
  };

  const fuseProject = new Fuse(projects, fuseOptions)
  const fuseAA = new Fuse(projectAAs, fuseOptions)
  const fuseStation = new Fuse(projectStations, fuseOptions)

  const handleSelectedProject = async (projectID, idx) => {
    setProjectID(projectID)
    try {
      await getProjectStations(projectID)
    } catch (error) {
      console.log(error)
    }
    try {
      await getProjectAAs(projectID)
    } catch (error) {
      console.log(error)
    }
    // try {
    //   await getProjectDocs(projectID)
    // } catch (error) {
    //   console.log(error)
    // }
  }

  const fillProjects = async() => {
    await checkOrg(userEmail, setOrgCode, setOrgs)
    const projectsArr = await getProjects(orgCode)
    console.log(projectsArr)
    setProjects(projectsArr[0].projObj);
    setFiltered(projectsArr[0].projObj);
    setLicense(orgs.filter(org => org.orgCode === orgCode)[0].assigned)
    projectsArr[0].projObj.length && setProjectID(projectsArr[0].projObj[0].projectID)
    handleSelectedProject(projectsArr[0].projObj.length ? projectsArr[0].projObj[0].projectID : "sd", 0)
  }

  const handleProjectSearch = (name) => {
    const result = fuseProject.search(name)
    const newFiltered = []
    for (const item of result) {
      newFiltered.push(item.item)
    }
    setFiltered(newFiltered)
    setProjectSearch(name)
  }

  const handleAASearch = (name) => {
    const result = fuseAA.search(name)
    const newFiltered = []
    for (const item of result) {
      newFiltered.push(item.item)
    }
    setFilteredAAs(name.length ? newFiltered : projectAAs)
    setAASearch(name)
  }

  const handleStationSearch = (name) => {
    const result = fuseStation.search(name)
    const newFiltered = []
    for (const item of result) {
      newFiltered.push(item.item)
    }
    setFilteredStations(name.length ? newFiltered : projectStations)
    setStationSearch(name)
  }
  const AnimatedText = animated(Text)

  const renderFavorites = () => {
    const chunkSize = 2;

    const chunks = [];
    const favorites = filtered.filter(proj => proj.favorite)

    return favorites.map((project, idx) => {
      let rowStart = (Math.floor(idx / 2) * 7) + Math.floor(idx / 2)
      const colStart = idx % 2 === 0 ? 1 : 5
      let rowEnd = (Math.floor(idx / 2) * 7 + 7) + Math.floor(idx / 2)
      const colEnd = idx % 2 === 0 ? 4 : 8
      return (
          <View style={{...gridArea(40, 9, [rowStart + 3, colStart, rowEnd + 3, colEnd])}}>
            <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
          </View>
      )
    })
  }


  const renderProjects = () => {
    const chunkSize = 2;

    const chunks = [];

    for (let i = 0; i < projects.length; i += chunkSize) {
      const chunk = projects.slice(i, i + chunkSize);
      chunks.push(chunk);
    }

    const favorites = filtered.filter(proj => proj.favorite)

    return filtered.map((project, idx) => {
      const rowStart = listView ? idx * 6 + idx + 6 : (Math.floor((idx) / 2) * 7) + Math.floor((idx) / 2) + 6
      const colStart = idx % 2 === 0 ? 1 : 5
      const rowEnd = listView ? rowStart + 6 : (Math.floor((idx) / 2) * 7 + 7) + Math.floor((idx) / 2) + 6
      const colEnd = idx % 2 === 0 ? 4 : 8
      return (
          <View key={idx} style={{...gridArea(40, 9, [rowStart, listView ? 1 : colStart, rowEnd, listView ? 8 : colEnd])}}>
            <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
          </View>
      )
    })
  }


  const renderAAs = () => {
    const chunkSize = 2;

    const chunks = [];

    for (let i = 0; i < filteredAAs.length; i += chunkSize) {
      const chunk = filteredAAs.slice(i, i + chunkSize);
      chunks.push(chunk);
    }

    return chunks.map((chunk, idx) => {
      return (
        <View key={idx} style={{
          display: "flex",
          width: deviceWidth,
          height: 150,
          flexDirection: "row"
        }}>
          <View style={{...gridPosition(1, 5, 0, 0, 3), flex: 1}}>
            <SubProject key={idx} subProjectID={chunk[0].aaID} idx={idx} subProjectName={chunk[0].aaName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={chunk[0].confinedState ? "Confined" : "Non-Confined"} date={chunk[0].date} app="ecoscan" />
          </View>
          {chunk.length > 1 
          ? <View style={{...gridPosition(6, 10, 0, 0, 3), flex: 1}}>
            <SubProject key={idx} subProjectID={chunk[1].aaID} idx={idx} subProjectName={chunk[1].aaName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={chunk[1].confinedState ? "Confined" : "Non-Confined"} date={chunk[1].date} app="ecoscan" />
          </View>
          : null}
        </View>
      )
    })
  }


  const renderStations = () => {
    const chunkSize = 2;

    const chunks = [];

    for (let i = 0; i < filteredStations.length; i += chunkSize) {
      const chunk = filteredStations.slice(i, i + chunkSize);
      chunks.push(chunk);
    }

    return chunks.map((chunk, idx) => {
      let displayDate1 = ""
      if (chunk[0].stationData) {
        const dates = Object.keys(chunk[0].stationData)
        let earliest = Infinity
        for (const date of dates) {
          const curDate = parseInt(date.replace(/-/g, ""))
          if (curDate < earliest) {
            earliest = curDate
            displayDate1 = date
          }
        }
      }
      let displayDate2 = ""
      if (chunk.length > 1 & chunk[1].stationData) {
        const dates = Object.keys(chunk[1].stationData)
        let earliest = Infinity
        for (const date of dates) {
          const curDate = parseInt(date.replace(/-/g, ""))
          if (curDate < earliest) {
            earliest = curDate
            displayDate2 = date
          }
        }
      }
      return (
        <View key={idx} style={{
          display: "flex",
          width: deviceWidth,
          height: 150,
          flexDirection: "row"
        }}>
          <View style={{...gridPosition(1, 5, 0, 0, 3), flex: 1}}>
          <SubProject key={idx} subProjectID={chunk[0].stationID} idx={idx} subProjectName={chunk[0].stationName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={`(${chunk[0].coordinates.length ? chunk[0].coordinates[0] : ''}), (${chunk[0].coordinates.length ? chunk[0].coordinates[1] : ''})`} date={displayDate1} app="ecosnap" />
          </View>
          {chunk.length > 1 
          ? <View style={{...gridPosition(6, 10, 0, 0, 3), flex: 1}}>
            <SubProject key={idx} subProjectID={chunk[1].stationID} idx={idx} subProjectName={chunk[1].stationName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={`(${chunk[1].coordinates.length ? chunk[1].coordinates[0] : ''}), (${chunk[1].coordinates.length ? chunk[1].coordinates[1] : ''})`} date={displayDate2} app="ecosnap" />
          </View>
          : null}
        </View>
      )
    })
  }

  const handleSort = async (sort) => {
    const newList = filtered 
    setSortState(sort)
    switch (sort) {
      case "name":
        await newList.sort((a, b) => {
          if (a.projectName < b.projectName) {
            return -1
          }
          if (a.projectName > b.projectName) {
            return 1
          }
          return 0
        })
        break;
      case "client":
        await newList.sort((a, b) => {
          if (a.projectClient < b.projectClient) {
            return -1
          }
          if (a.projectClient > b.projectClient) {
            return 1
          }
          return 0
        })
        break;
      case "number":
        await newList.sort((a, b) => {
          if (a.projectNumber < b.projectNumber) {
            return -1
          }
          if (a.projectNumber > b.projectNumber) {
            return 1
          }
          return 0
        })
        break;
      default :
      return
    }
    setFiltered(newList)
  }



  useEffect(() => {
    fillProjects()
  }, [])


  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;
  return (
    <View style={{ height: deviceHeight, width: deviceWidth }}>
      {omnibarSelectionState === "projects" 
      ? <ScrollView style={styles.page}>
        {/* <TouchableOpacity onPress={() => setShowAddAssetState('ecosnap')}><Text>Add Station</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setShowAddAssetState('ecoscan')}><Text>Add AA</Text></TouchableOpacity> */}
        {/* {showCreatePage ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : null} */}
        <Button title="Close Search" onPress={() => {setFiltered(projects); setProjectSearch("")}} />
        <TextInput onPressOut={() => {setFiltered([]); setProjectSearch("")}} onEndEditing={() => {setFiltered(projects); setProjectSearch("")}} placeholder="Search Project" style={{borderWidth: 1}} value={projectSearch} onChangeText={handleProjectSearch} />
        {/* <TextInput placeholder="Search AA" style={{borderWidth: 1}} value={aaSearch} onChangeText={handleAASearch} />
        <TextInput placeholder="Search Station" style={{borderWidth: 1}} value={stationSearch} onChangeText={handleStationSearch} /> */}
        <DropDownPicker
          open={openDropdown}
          value={sortState}
          items={[
            {label: "Project Name", value: "name"},
            {label: "Project Client", value: "client"},
            {label: "Project Number", value: "number"},
          ]}
          setOpen={setOpenDropdown}
          // setValue={setSortState}
          onSelectItem={(item) => handleSort(item.value)}

          theme="DARK"
        />
        <Button title={`${listView ? "list" : "grid"}`} onPress={() => setListView(prev => !prev)} />
        {/* {showCreatePage ? <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)} /> : null} */}

        
        <View style={{position: "relative", height: 500, marginTop: 10}}>
          {/* <Text style={{...gridArea(40, 9, [1, 1, 4, 8])}}>FAVORITES</Text>
          {renderFavorites()} */}
          <Text style={{...gridArea(40, 9, [1, 1, 4, 8])}}>PROJECTS</Text>
            {renderProjects()}
          {/* <Text>AAs</Text>
          <View style={{display: "flex", flexDirection: "column"}}>
            {renderAAs()}
          </View>
          <Text>Stations</Text>
          <View style={{display: "flex", flexDirection: "column"}}>
            {renderStations()}
          </View> */}

        </View>
          
      </ScrollView> : null}
      {omnibarSelectionState === "org" ? <View style={styles.page}>
        <Text>Org</Text>
      </View> : null}
      {omnibarSelectionState === "alerts" ? <View style={styles.page}>
        <Text>Alerts</Text>
      </View> : null}
      {omnibarSelectionState === "settings" ? <View style={styles.page}>
        <Text>Settings</Text>
        <AnimatedText style={{...animatedStyle, ...AppStyles.text}}>HELLO</AnimatedText>
        <Button title="show" onPress={() => setShowText(prev => !prev)} />
      </View> : null}
      <View style={styles.mainNav}>
        <TouchableOpacity style={AppStyles.addProjectButton} onPress={() => setShowCreatePage(prev => !prev)}><Text style={{color: "white", fontSize: 40, height: 54}}>+</Text></TouchableOpacity>
        <Button title="Projects" onPress={() => setOmnibarSelectionState("projects")} />
        <Button title="Org" onPress={() => setOmnibarSelectionState("org")} />
        <Button title="Alerts" onPress={() => setOmnibarSelectionState("alerts")} />
        <Button title="Settings" onPress={() => setOmnibarSelectionState("settings")} />
      </View>
      <View style={{ height: deviceHeight / 3, width: deviceWidth, position: 'absolute', bottom: showCreatePage ? 0 : -deviceHeight / 3, backgroundColor: 'gray' }}>
        {showAddAssetState === "" ? <>
          <Button title="Close" onPress={() => setShowCreatePage(false)} />
          <Button title="New Project" onPress={() => setShowAddAssetState("ecosphere")} />
          <Button title="New AA" onPress={() => setShowAddAssetState("ecoscan")} />
          <Button title="New Station" onPress={() => setShowAddAssetState("ecosnap")} />
        </> : <Button title="Back" onPress={() => setShowAddAssetState("")} />}
        {showAddAssetState === "ecosphere" ? <>
          <TextInput placeholder="Project Name" style={{borderWidth: 1}} value={newName} onChangeText={setNewName} />
          <TextInput placeholder="Project Client" style={{borderWidth: 1}} value={newClient} onChangeText={setNewClient} />
          <TextInput placeholder="Project Number" style={{borderWidth: 1}} value={newNumber} onChangeText={setNewNumber} />
          <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode, newClient, newNumber)} />
        </> : null}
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
      </View>
    </View>
  )
};


const styles = StyleSheet.create({
  project: {
    height: 100,
    margin: 10,
    marginTop: 50,
    borderWidth: 1,
    padding: 10,
  },
  assetButtonContainer: {
    display: "flex",
    flexDirection: "row"
  },
  page: {
    overflow: "auto",
    flex: .9,
    paddingTop: 40 
  },
  mainNav: {
    position: "relative",
    bottom: 0,
    left: 0,
    borderWidth: 1,
    flex: .1,
    backgroundColor: "gray",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});


export default Catalog;
