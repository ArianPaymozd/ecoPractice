import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useGlobalState } from "../Context";
import DropDownPicker from "react-native-dropdown-picker";
import { gridArea } from "../helpers/layoutHelpers";
import { useState } from "react";
import Fuse from "fuse.js"
import Project from "../components/Project";
import SubProject from "../components/SubProject"
import Modal from "../components/Modal";

const Projects = () => {
    const {
      projects,
      filtered,
      setFiltered,
      projectID,
      setProjectID,
      deviceHeight,
      deviceWidth,
      filteredAAs,
      filteredStations,
      setShowCreatePage,
      setShowAddAssetState,
      showCreatePage,
      selectedApp,
      setSelectedApp
    } = useGlobalState();
  
    const [openDropdown, setOpenDropdown] = useState(false)
    const [listView, setListView] = useState(false)
    const [searching, setSearching] = useState(false)
    const [sortState, setSortState] = useState("")
    const [projectSearch, setProjectSearch] = useState("")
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
  
    const handleProjectSearch = (name) => {
      const result = fuseProject.search(name)
      const newFiltered = []
      for (const item of result) {
        newFiltered.push(item.item)
      }
      setFiltered(newFiltered)
      setProjectSearch(name)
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


  const renderProjects = () => {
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

    return filteredAAs.map((aa, idx) => {
      const rowStart = listView ? idx * 6 + idx + 6 : (Math.floor((idx) / 2) * 7) + Math.floor((idx) / 2) + 6
      const colStart = idx % 2 === 0 ? 1 : 5
      const rowEnd = listView ? rowStart + 6 : (Math.floor((idx) / 2) * 7 + 7) + Math.floor((idx) / 2) + 6
      const colEnd = idx % 2 === 0 ? 4 : 8
      return (
        <View key={idx} style={{...gridArea(40, 9, [rowStart, listView ? 1 : colStart, rowEnd, listView ? 8 : colEnd])}}>
          <SubProject key={idx} subProjectID={aa.aaID} idx={idx} subProjectName={aa.aaName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={aa.confinedState ? "Confined" : "Non-Confined"} date={aa.date} app="ecoscan" />
        </View>
      )
    })
  }


  const renderStations = () => {

    return filteredStations.map((station, idx) => {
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
      const rowStart = listView ? idx * 6 + idx + 6 : (Math.floor((idx) / 2) * 7) + Math.floor((idx) / 2) + 6
      const colStart = idx % 2 === 0 ? 1 : 5
      const rowEnd = listView ? rowStart + 6 : (Math.floor((idx) / 2) * 7 + 7) + Math.floor((idx) / 2) + 6
      const colEnd = idx % 2 === 0 ? 4 : 8
      return (
        <View key={idx} style={{...gridArea(40, 9, [rowStart, listView ? 1 : colStart, rowEnd, listView ? 8 : colEnd])}}>
          <SubProject key={idx} subProjectID={station.stationID} idx={idx} subProjectName={station.stationName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${station.coordinates.length ? station.coordinates[1] : ''})`} date={displayDate} app="ecosnap" />
        </View>
      )
    })
  }


  const projectPage = (
    <ScrollView>
      <Text>Projets</Text>
      {!searching ? <Button title="Search" onPress={() => {setFiltered([]); setProjectSearch(""); setSearching(true)}} /> : null}
      {searching ? <><Button title="Close Search" onPress={() => {setFiltered(projects); setProjectSearch(""); setSearching(false)}} />
      <TextInput placeholder="Search Project" style={{borderWidth: 1}} value={projectSearch} onChangeText={handleProjectSearch} /></> : null}
      {/* <TextInput placeholder="Search AA" style={{borderWidth: 1}} value={aaSearch} onChangeText={handleAASearch} />
      <TextInput placeholder="Search Station" style={{borderWidth: 1}} value={stationSearch} onChangeText={handleStationSearch} /> */}
      {!searching ? <DropDownPicker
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
      /> : null}
      {filtered.length ? <Button title={`${listView ? "list" : "grid"}`} onPress={() => setListView(prev => !prev)} /> : null}
      {/* {showCreatePage ? <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)} /> : null} */}

      
      <View style={{position: "relative", height: 500, marginTop: 10}}>
        {/* <Text style={{...gridArea(40, 9, [1, 1, 4, 8])}}>FAVORITES</Text>
        {renderFavorites()} */}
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
    </ScrollView>
  )



  const appPage = (
    <View style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0, backgroundColor: 'gray', zIndex: 50 }} >
      <View style={{...gridArea(40, 9, [5, 1, 10, 4]), backgroundColor: "blue"}}>
        <Text>ecoScan</Text>
        <Button title="+" onPress={() => {setShowCreatePage(true); setShowAddAssetState("ecoscan")}}/>
        <Button title={`Assets ${filteredAAs.length}`} onPress={() => setSelectedApp("ecoscan")}/>
      </View>
      <View style={{...gridArea(40, 9, [5, 5, 10, 8]), backgroundColor: "purple"}}>
        <Text>ecoSnap</Text>
        <Button title="+" onPress={() => {setShowCreatePage(true); setShowAddAssetState("ecosnap")}}/>
        <Button title={`Assets ${filteredStations.length}`} onPress={() => setSelectedApp("ecosnap")}/>
      </View>
      <View style={{...gridArea(40, 9, [11, 1, 16, 4]), backgroundColor: "yellow"}}>
        <Text>ecoDocs</Text>
        <Button title="+" onPress={() => {setShowCreatePage(true); setShowAddAssetState("ecoscan")}}/>
        <Button title={`Assets ${filteredAAs.length}`}/>
      </View>

      <Button title="Back" onPress={() => setProjectID("")} />
    </View>
  )

  const assetPage = () => {
    switch (selectedApp) {
      case "ecoscan" :
        return (
          <View style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0, backgroundColor: 'gray', zIndex: 50 }} >
            {renderAAs()}
            <Button title="Back" onPress={() => setSelectedApp("")} />
          </View>
        )
      case "ecosnap":
        return (
          <View style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0, backgroundColor: 'gray', zIndex: 50 }} >
          <Button title="Back" onPress={() => setSelectedApp("")} />
            {renderStations()}
          </View>
        )
      default :
        return (
          <View style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0, backgroundColor: 'gray', zIndex: 50 }} >
          </View>
        )

    }
  }


  
  const renderProjectPage = () => {
    if (!projectID.length) {
      return projectPage
    } else if (projectID.length && !selectedApp.length) {
      return appPage
    } else if (projectID.length && selectedApp.length) {
      return assetPage()
    }
  }

  return (
    <View style={{...styles.page, height: deviceHeight, width: deviceWidth, position: "relative"}}>
      <Modal 
      app={selectedApp.length ? selectedApp : "ecosphere"}
      />
      {/* <TouchableOpacity onPress={() => setShowAddAssetState('ecosnap')}><Text>Add Station</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => setShowAddAssetState('ecoscan')}><Text>Add AA</Text></TouchableOpacity> */}
      {/* {showCreatePage ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : null} */}
      

      {renderProjectPage()}
    </View>

  )
}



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
    paddingTop: 40 ,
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

export default Projects