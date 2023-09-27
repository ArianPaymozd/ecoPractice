import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { StyleSheet, Text, View } from 'react-native';
import { checkOrg, getProjects } from '../helpers/fetchHelpers';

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
    <View>
      {projectAAs.map((aa, idx) => {
        return (
          <Text style={styles.text} key={idx}>{aa.aaName}</Text>
        )
      })}
      {projectStations.map((station, idx) => {
        return (
          <Text style={styles.text} key={idx}>{station.stationName}</Text>
        )
      })}
      
    </View>
  )
};


const styles = StyleSheet.create({
  text: {
    height: 40,
    margin: 50,
    borderWidth: 1,
    padding: 10,
  },
});


export default Catalog;
