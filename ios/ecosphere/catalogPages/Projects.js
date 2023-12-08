import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from "react-native";
import { useGlobalState } from "../Context";
import DropDownPicker from "react-native-dropdown-picker";
import { gridArea } from "../../layoutHelpers";
import { useEffect, useState } from "react";
import Fuse from "fuse.js"
import Project from "../components/Project";
import SubProject from "../components/SubProject"
import Modal from "../components/Modal";
import AppPageItem from "../components/AppPageItem";
import { useUniversalState } from "../../Context";

import EcoRow from '../assets/icons/EcoRow.svg';
import EcoGrid from '../assets/icons/EcoGrid.svg';
import EcoSearch from '../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../assets/icons/EcoSearchBackArrow.svg';
import EcoMore from '../assets/icons/EcoMore.svg';
import EcoBack from '../assets/icons/EcoBack.svg';
import EcoAddAsset from '../assets/icons/EcoAddAsset.svg';
import EcoAppPageArrow from '../assets/icons/EcoAppPageArrow.svg';

const Projects = () => {
    const {
      projects,
      filtered,
      setFiltered,
      deviceHeight,
      deviceWidth,
      filteredAAs,
      filteredStations,
      setShowCreatePage,
      setShowAddAssetState,
      showCreatePage,
      selectedApp,
      setSelectedApp,
      searching, 
      setSearching,
      isModalVisible,
      setIsModalVisible, 
      setModalProjectID,
      setPopulateCreatePage
    } = useGlobalState();
    const {projectID, setProjectID} = useUniversalState()
  
    const [openDropdown, setOpenDropdown] = useState(false)
    const [listView, setListView] = useState(true)
    const [sortState, setSortState] = useState("number")
    const [sortedProjects, setSortedProjects] = useState([])
    const [renderedProjects, setRenderedProjects] = useState([])
    const [projectSearch, setProjectSearch] = useState("")
    const [expantionMap, setExpantionMap] = useState({})
    const [searchFocusState, setSearchFocusState] = useState(true)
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

    useEffect(() => {
      renderProjects(sortedProjects, sortState)
    }, [listView, JSON.stringify(expantionMap)])

    useEffect(() => {
      handleSort(sortState)
    }, [JSON.stringify(filtered)])
  
    const handleSort = async (sort) => {
      try {
        const newList = filtered 
        setSortState(sort)
        switch (sort) {
          case "name":
            await newList.sort((a, b) => {
              if (!a.projectName) a.projectName = "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"
              if (!b.projectName) b.projectName = "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"
              if (a.projectName.toLowerCase() < b.projectName.toLowerCase()) {
                if (a.projectName === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.projectName = "No Name"
                if (b.projectName === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.projectName = "No Name"
                return -1
              }
              if (a.projectName.toLowerCase() > b.projectName.toLowerCase()) {
                if (a.projectName === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.projectName = "No Name"
                if (b.projectName === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.projectName = "No Name"
                return 1
              }
              if (a.projectName === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.projectName = "No Name"
              if (b.projectName === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.projectName = "No Name"
              return 0
            })
            break;
          case "client":
            await newList.sort((a, b) => {
              if (!a.projectClient) a.projectClient = "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"
              if (!b.projectClient) b.projectClient = "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"
  
              if (a.projectClient.toLowerCase() < b.projectClient.toLowerCase()) {
                if (a.projectClient === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.projectClient = "No Client"
                if (b.projectClient === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.projectClient = "No Client"
                return -1
              }
              if (a.projectClient.toLowerCase() > b.projectClient.toLowerCase()) {
                if (a.projectClient === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.projectClient = "No Client"
                if (b.projectClient === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.projectClient = "No Client"
                return 1
              }
              if (a.projectClient === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.projectClient = "No Client"
              if (b.projectClient === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.projectClient = "No Client"
              return 0
            })
            break;
          case "number":
            await newList.sort((a, b) => {
              if (!a.projectNumber) a.projectNumber = 99999999999
              if (!b.projectNumber) b.projectNumber = 99999999999
              if (a.projectNumber < b.projectNumber) {
                if (a.projectNumber === 99999999999) a.projectNumber = "No Number"
                if (b.projectNumber === 99999999999) b.projectNumber = "No Number"
                return -1
              }
              if (a.projectNumber > b.projectNumber) {
                return 1
              }
              return 0
            })
            break;
          case "folder":
            await newList.sort((a, b) => {
              if (!a.folder) a.folder = "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"
              if (!b.folder) b.folder = "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"
              if (a.folder.toLowerCase() < b.folder.toLowerCase()) {
                if (a.folder === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.folder = "No Folder"
                if (b.folder === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.folder = "No Folder"
                return -1
              }
              if (a.folder.toLowerCase() > b.folder.toLowerCase()) {
                if (a.folder === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.folder = "No Folder"
                if (b.folder === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.folder = "No Folder"
                return 1
              }
              if (a.folder === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") a.folder = "No Folder"
              if (b.folder === "zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz") b.folder = "No Folder"
              return 0
            })
            break;
          default :
          return
        }
        let curValue = []
        const newSorted = []
        for (const idx in newList) {
          const sortMap = {
            "number": "projectNumber",
            "client": "projectClient",
            "name": "projectName",
            "folder": "folder"
          }
          const project = newList[idx]
          if (sort === "name") {
            if (!curValue.length ) {
              curValue.push(project)
            } else if ( newList[idx - 1] &&  project[sortMap[sort]][0] === newList[idx - 1][sortMap[sort]][0]) {
              curValue.push(project)

            } else {
              newSorted.push(curValue)
              curValue = [project]
            }
          } else {
            if (!curValue.length ) {
              curValue.push(project)
            } else if ( newList[idx - 1] &&  project[sortMap[sort]] === newList[idx - 1][sortMap[sort]]) {
              curValue.push(project)

            } else {
              newSorted.push(curValue)
              curValue = [project]
            }
          }
        }
        if (curValue.length) {
          newSorted.push(curValue)
          curValue = []
        }
        setSortedProjects(newSorted)
        setFiltered(newList)
        await renderProjects(newSorted, sort)
      } catch (err) {
        console.error(err)
      }
    }


  const renderProjects = async (sortedProjects, sortState) => {
    let result = []
    let expantions = {}
    for (const idx in sortedProjects) {
      const sortMap = {
        "number": "projectNumber",
        "client": "projectClient",
        "name": "projectName",
        "folder": "folder"
      }
      const group = sortedProjects[idx]
      const expandable = []
      const projectHeight = listView ? 116 : 154
      const projectWidth = listView ? deviceWidth - 32 : (deviceWidth / 2) - 28
      const projectVerticalMargin = listView ? 8 : 10
      const projectTotalVerticalMargin = projectVerticalMargin * 2

      group.forEach((project, idx) => {
        expandable.push(
          <View key={project.projectID} style={{marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth}}>
            <Project favorite={project.favorite} projObj={project} key={idx} projectName={project.projectName} projectID={project.projectID} />
          </View>
        )
      })
      const label = group[0][sortMap[sortState]]
      result.push(
        <View  key={sortState === "name" ? label.toUpperCase() : label} style={{ paddingHorizontal: 16, marginTop: 32, marginBottom: 12}}>
          <Text style={{fontFamily: 'Poppins-Semibold', fontSize: 16, color: '#f1f1f1'}}>{sortState === "name" ? label.toUpperCase() : label}</Text>
          {expandable.length > 10 ? <Button onPress={() => {
            setExpantionMap(prev => ({
              ...prev,
              [label]: prev[label] === true ? false : true
            }));
            setFiltered(expantionMap[label] ? projects : filtered.filter(project => project[sortMap[sortState]] === label))
          }} title={expantionMap[label] === true ? "View Less" : "View All"} /> : null}
        </View>
      )
      console.log(expandable.length)
      const expandedHeight = listView ? (projectHeight + projectTotalVerticalMargin) * expandable.length  : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1)
      const collapsedHeight = listView ? (projectHeight + projectTotalVerticalMargin) * 10  : (projectHeight + projectTotalVerticalMargin) * 5
      result.push(<View style={{ overflow: "hidden", marginBottom: 28, height: expantionMap[label] === true || expandable.length < 10 ? expandedHeight : collapsedHeight, flexWrap: "wrap", flexDirection: "row", justifyContent: 'space-evenly'}}>{expandable}</View>)
    }
    setRenderedProjects(result)
  }


  const renderAAs = () => {
    

    return filteredAAs.map((aa, idx) => {
      const projectHeight = listView ? 116 : 154
      const projectWidth = listView ? deviceWidth - 32 : (deviceWidth / 2) - 28
      const projectVerticalMargin = listView ? 8 : 10
      return (
        <View key={idx} style={{marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth}}>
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
      const projectHeight = listView ? 116 : 154
      const projectWidth = listView ? deviceWidth - 32 : (deviceWidth / 2) - 28
      const projectVerticalMargin = listView ? 8 : 10
      return (
        <View key={idx} style={{marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth}}>
          <SubProject key={idx} subProjectID={station.stationID} idx={idx} subProjectName={station.stationName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${station.coordinates.length ? station.coordinates[1] : ''})`} date={displayDate} app="ecosnap" />
        </View>
      )
    })
  }


  const projectPage = (
    <>
      <View style={{...gridArea(844, 9, [76, 1, 118, 8])}}>
        {!searching ? <Text style={{...styles.headerText}}>Projects</Text> : null}
      </View>
      {!searching 
      ? <View style={{...gridArea(844, 9, [87, 7, 108, 8]), flexDirection: 'row', justifyContent: 'flex-end', zIndex: 10}}>
          {true ? 
            <TouchableOpacity onPress={() => setListView(prev => !prev)}>
              {!listView ? <EcoRow /> : <EcoGrid />}
            </TouchableOpacity> 
          : null}
          <TouchableOpacity style={{marginLeft: 20}} onPress={() => {setFiltered([]); setProjectSearch(""); setSearching(true)}}>
            <EcoSearch />
          </TouchableOpacity>
        </View>
      : null}
      {searching 
      ? <View style={{...gridArea(844, 9, [68, 1, 112, 8]), ...styles.searchBarView, borderColor: searchFocusState ? '#3886C7' : '#696969', flexDirection: 'row', alignItems:'center'}}>
          <Pressable onPress={() => {setFiltered(projects); setProjectSearch(""); setSearching(false)}} style={{...styles.searchButtonPadding}}>
            <EcoSearchBackArrow />
          </Pressable>
          <TextInput 
            autoFocus={true}
            onBlur={() => setSearchFocusState(false)}
            onFocus={() => setSearchFocusState(true)}
            placeholder="Search Project" 
            placeholderTextColor={styles.searchBarPlaceholderText.color}
            placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
            style={{...styles.searchBar, ...styles.searchBarInputText}} 
            value={projectSearch} 
            onChangeText={handleProjectSearch} 
          />
        </View>
      : null}
      {/* <TextInput placeholder="Search AA" style={{borderWidth: 1}} value={aaSearch} onChangeText={handleAASearch} />
      <TextInput placeholder="Search Station" style={{borderWidth: 1}} value={stationSearch} onChangeText={handleStationSearch} /> */}
      {!searching ? <View style={{...gridArea(844, 9, [154, 1, 200, 8]), zIndex: 100}}><DropDownPicker
        style={{...styles.sortingDropdown}}
        textStyle={{...styles.dropdownFont}}
        open={openDropdown}
        value={sortState}
        items={[
          {label: "Project Name", value: "name", containerStyle: {...styles.dropdownExpanded}},
          {label: "Project Client", value: "client", containerStyle: {...styles.dropdownExpanded}},
          {label: "Project Number", value: "number", containerStyle: {...styles.dropdownExpanded}},
          {label: "Folder", value: "folder", containerStyle: {...styles.dropdownExpandedEnd}},
        ]}
        setOpen={setOpenDropdown}
        // setValue={setSortState}
        onSelectItem={(item) => handleSort(item.value)}
        zIndex={999999}

        theme="DARK"
      /> 
      </View>
      : null}


      

      {/* {showCreatePage ? <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)} /> : null} */}
    <View>
      <ScrollView style={{height: deviceHeight - 300, position: "absolute", top: !searching ? 140 : 54}}>
        {/* <Text style={{...gridArea(40, 9, [1, 1, 4, 8])}}>FAVORITES</Text>
        {renderFavorites()} */}
          {renderedProjects}
        {/* <Text>AAs</Text>
        <View style={{display: "flex", flexDirection: "column"}}>
          {renderAAs()}
        </View>
        <Text>Stations</Text>
        <View style={{display: "flex", flexDirection: "column"}}>
          {renderStations()}
        </View> */}

      </ScrollView>

    </View>
      
    </>
  )



  const appPage = (
    <View style={{...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 50, backgroundColor: styles.backgroundC}}>
      <View style={{...gridArea(844, 9, [87, 1, 108, 8]), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
        <TouchableOpacity onPress={() => {setProjectID('')}}>
          <EcoBack />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {setIsModalVisible(!isModalVisible); setModalProjectID(projectID)}}>
          <EcoMore />
        </TouchableOpacity>
      </View>
      <View style={{...gridArea(844, 9, [140, 1, 173, 8])}}>
        <Text style={{...styles.header2}}>test</Text>
      </View>
      <View style={{...gridArea(844, 9, [213, 1, 331, 8]), flexDirection: 'row', justifyContent: 'space-between'}}>
         {/* <TouchableOpacity onPress={() => setSelectedApp("ecoscan")}>
          <View style={{backgroundColor: "#A9C7E1", borderRadius: 8, height: 118, width: (deviceWidth / 2) - 28, padding: 16}}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
              <Text style={{...styles.appName}}>ecoScan</Text>
              <TouchableOpacity onPress={() => {setPopulateCreatePage(true); setShowCreatePage(true); setShowAddAssetState("ecoscan")}} style={{zIndex:5}}>
                <View style={{...styles.addAssetButton}}>
                  <EcoAddAsset />
                </View>
              </TouchableOpacity>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 38}}>
              <Text>Assets: {filteredAAs.length}</Text>
              <EcoAppPageArrow />
            </View>
          </View>
        </TouchableOpacity>  */}
        <AppPageItem />
        <View style={{backgroundColor: "#BFACE4"}}>
          <Text>ecoSnap</Text>
          <Button title="+" onPress={() => {setPopulateCreatePage(true); setShowCreatePage(true); setShowAddAssetState("ecosnap")}}/>
          <Button title={`Assets ${filteredStations.length}`} onPress={() => setSelectedApp("ecosnap")}/>
        </View>
      </View>
      <View style={{...gridArea(844, 9, [355, 1, 473, 8])}}>
        <View style={{backgroundColor: "#DCC38C"}}>
          <Text>ecoDocs</Text>
          <Button title="+" onPress={() => {setPopulateCreatePage(true); setShowCreatePage(true); setShowAddAssetState("ecoscan")}}/>
          <Button title={`Assets ${filteredAAs.length}`}/>
        </View>
      </View>
    </View>
  )

  const assetPage = () => {
    switch (selectedApp) {
      case "ecoscan" :
        return (
          <View style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0, backgroundColor: 'gray', zIndex: 50 }} >
            <ScrollView>
              <View style={{ flexWrap: "wrap", flexDirection: "row", justifyContent: 'space-evenly'}}>
                {renderAAs()}
              </View>
            </ScrollView>
            <Button title="Back" onPress={() => setSelectedApp("")} />
          </View>
        )
      case "ecosnap":
        return (
          <View style={{...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 50, backgroundColor: "gray", borderWidth: 1, borderColor: 'white' }} >
            <View style={{...gridArea(844, 9, [87, 1, 108, 8]), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
              <TouchableOpacity onPress={() => setSelectedApp("")}>
                <EcoBack />
              </TouchableOpacity>
            </View>
            <View style={{...gridArea(844, 9, [150, 1, 171, 3]), borderWidth: 1, borderColor: 'white'}}>
              <TouchableOpacity>
                <Text style={{fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: 14}}>New Asset +</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={{height: deviceHeight -350, width: deviceWidth, position: 'absolute', top: 180}}>
              {renderStations()}
            </ScrollView>
          </View>
        )
      default :
        return (
          <View style={{ height: deviceHeight, width: deviceWidth, position: 'absolute', top: 0, left: 0, backgroundColor: 'purple', zIndex: 50 }} >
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
};



const styles = StyleSheet.create({
  project: {
    height: 100,
    margin: 10,
    marginTop: 50,
    borderWidth: 1,
    padding: 10,
  },
  headerText: {
    color: '#F1F1F1',
    fontSize: 28,
    fontFamily: 'Poppins-SemiBold'
  },
  header2: {
    color: '#F1F1F1',
    fontSize: 22,
    fontFamily: 'Poppins-SemiBold'
  },
  appName: {
    color: '#1e1e1e',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold'
  },
  assetButtonContainer: {
    display: "flex",
    flexDirection: "row"
  },
  searchBar: {
    backgroundColor: '#0D0D0D',
    flex: 1,
  },
  searchBarView: {
    borderRadius: 5, 
    borderWidth: 1.35, 
    paddingRight: 16,
    backgroundColor: '#0D0D0D',
  },
  searchButtonPadding: {
    paddingHorizontal: 16,
    height: 40, 
    flexDirection: 'row',
    alignItems: 'center',
  },
  page: {
    overflow: "auto",
    flex: .9,
    paddingTop: 40 ,
  },
  addAssetButton: {
    padding: 9,
    backgroundColor: '#f6f6f6',
    borderRadius: 7,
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
  sortingDropdown: {
    borderRadius: 6, 
    backgroundColor: '#0d0d0d', 
    borderColor: '#696969', 
    paddingHorizontal: 16, 

  },
  projectEntry: {
    borderRadius: 7,
  },
  searchBarPlaceholderText: {
    fontSize: 14,
    fontFamily: 'Lato-Regular', 
    color: '#7c7c7c'
  },
  searchBarInputText: {
    fontSize: 14,
    fontFamily: 'Lato-Regular', 
    color: '#f1f1f1'
  },
  dropdownFont: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular', 
    color: '#f1f1f1'
  },
  dropdownExpanded: {
    backgroundColor: '#0d0d0d', 
    paddingHorizontal: 16, 
    borderLeftColor: '#696969',
    borderRightColor: '#696969', 
    borderWidth: 1
  },

  dropdownExpandedEnd: {
    backgroundColor: '#0d0d0d', 
    paddingHorizontal: 16, 
    borderLeftColor: '#696969',
    borderRightColor: '#696969', 
    borderBottomColor: '#696969',
    borderWidth: 1
  },
  backgroundC: {
    backgroundColor: '#1e1e1e',
  }
  
});

export default Projects