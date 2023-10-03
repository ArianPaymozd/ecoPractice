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
  const [showAddAssetState, setShowAddAssetState] = useState(false)
  const [newName, setNewName] = useState("")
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
    setFiltered(name.length ? newFiltered : projects)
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


  useEffect(() => {
    fillProjects()
  }, [])
  var deviceHeight = Dimensions.get('window').height;
  var deviceWidth = Dimensions.get('window').width;
  return (
    <View style={{...AppStyles.grid, height: deviceHeight, }}>
      <View style={{...AppStyles.gridItem}}></View>
      {/* {omnibarSelectionState === "projects" 
      ? <ScrollView style={styles.page}>
        <TouchableOpacity onPress={() => setShowAddAssetState('ecosnap')}><Text>Add Station</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setShowAddAssetState('ecoscan')}><Text>Add AA</Text></TouchableOpacity>
        {showCreatePage ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : null}
        <TextInput placeholder="Search Project" style={{borderWidth: 1}} value={projectSearch} onChangeText={handleProjectSearch} />
        <TextInput placeholder="Search AA" style={{borderWidth: 1}} value={aaSearch} onChangeText={handleAASearch} />
        <TextInput placeholder="Search Station" style={{borderWidth: 1}} value={stationSearch} onChangeText={handleStationSearch} />
        {showCreatePage ? <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)} /> : null}

        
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
        <Text>FAVORITES</Text>
        {filtered.map((project, idx) => {
          if (!project.favorite) return
          return (
            <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
          )
        })}
        <Text>Projects</Text>
        {filtered.map((project, idx) => {
          if ( project.favorite) return
          return (
            <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
          )
        })}
        <Text>AAs</Text>
        {filteredAAs.map((aa, idx) => {
          return (
            <SubProject key={idx} subProjectID={aa.aaID} idx={idx} subProjectName={aa.aaName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={aa.confinedState ? "Confined" : "Non-Confined"} date={aa.date} app="ecoscan" />
          )
        })}
        <Text>Stations</Text>
        {filteredStations.map((station, idx) => {
          let displayDate = ""
          if (station.stationData) {
            const dates = Object.keys(station.stationData)
            let earliest = Infinity
            for (const date of dates) {
              const curDate = parseInt(date.replace(/-/g, ""))
              if (curDate < earliest) {
                earliest = curDate
                displayDate = date
              }
            }
          }
            return (
              <SubProject key={idx} subProjectID={station.stationID} idx={idx} subProjectName={station.stationName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${station.coordinates.length ? station.coordinates[1] : ''})`} date={displayDate} app="ecosnap" />
            )
          })
        }
          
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
      </View> */}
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
