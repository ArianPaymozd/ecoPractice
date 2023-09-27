import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { checkOrg, getProjects } from '../helpers/fetchHelpers';
import Project from '../components/Project';
import { handleCreateProject } from '../helpers/catalogHelpers';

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
  const [newName, setNewName] = useState("")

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

  useEffect(() => {
    fillProjects()
  }, [])
  return (
    <ScrollView style={styles.page}>
    {projects.map((project, idx) => {
      return (
        <Project projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
      )
    })}
    {/* {projectAAs.map((aa, idx) => {
      return (
        <Text style={styles.text} key={idx}>{aa.aaName}</Text>
      )
    })}
    {projectStations.map((station, idx) => {
      return (
        <Text style={styles.text} key={idx}>{station.stationName}</Text>
      )
    })} */}
    <TouchableOpacity onPress={() => setShowCreatePage(prev => !prev)}><Text>+</Text></TouchableOpacity>
      {showCreatePage ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : null}
      {showCreatePage ? <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)} /> : null}
      
    </ScrollView>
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
    height: "100%"
  }
});


export default Catalog;
