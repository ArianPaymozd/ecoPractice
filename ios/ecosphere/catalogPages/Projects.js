import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../Context';
import DropDownPicker from 'react-native-dropdown-picker';
import { gridArea } from '../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../components/Project';
import SubProject from '../components/SubProject';
import Modal from '../components/Modal';
import AppPageItem from '../components/AppPageItem';
import { useUniversalState } from '../../Context';

import EcoRow from '../assets/icons/EcoRow.svg';
import EcoGrid from '../assets/icons/EcoGrid.svg';
import EcoSearch from '../assets/icons/EcoSearch.svg';
import EcoSearchBackArrow from '../assets/icons/EcoSearchBackArrow.svg';
import EcoMore from '../assets/icons/EcoMore.svg';
import EcoBack from '../assets/icons/EcoBack.svg';
import Picker from '../../Picker';
import EcoClearAll from '../../assets/EcoClearAll.svg';
import EcoSnapDropDownPin from '../../ecosnap/assets/icons/EcoSnapDropDownPin.svg';
import EcoSnapDropDownArrow from '../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';

const Projects = () => {
  const {
    projects,
    filtered,
    setFiltered,
    deviceHeight,
    setFilteredAAs,
    deviceWidth,
    filteredAAs,
    filteredStations,
    setFilteredStations,
    projectStations,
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
    setPopulateCreatePage,
    setShowMainNav,
    listView,
    setListView,
    orgs,
    orgCode,
    setProjectStations
  } = useGlobalState();
  const { projectID, setProjectID, setBuffering, getResponsiveWidth, getResponsiveHeight, userEmail, stationData } = useUniversalState();

  const [openDropdown, setOpenDropdown] = useState(false);
  const [sortState, setSortState] = useState('number');
  const [aaSortState, setAASortState] = useState('date');
  const [sortedAAs, setSortedAAs] = useState([]);
  const [sortedProjects, setSortedProjects] = useState([]);
  const [renderedProjects, setRenderedProjects] = useState([]);
  const [projectSearch, setProjectSearch] = useState('');
  const [stationSearch, setStationSearch] = useState('');
  const [expantionMap, setExpantionMap] = useState("");
  const [searchFocusState, setSearchFocusState] = useState(true);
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
    keys: ['projectName', 'aaName', 'stationName'],
  };

  const fuseProject = new Fuse(projects.filter((project) => project.archived === undefined || !project.archived), fuseOptions);
  const fuseStation = new Fuse(projectStations.filter((project) => project.archived === undefined || !project.archived), fuseOptions);

  const handleProjectSearch = (name) => {
    const result = fuseProject.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFiltered(newFiltered);
    setProjectSearch(name);
  };

  const handleStationSearch = (name) => {
    const result = fuseStation.search(name);
    const newFiltered = [];
    for (const item of result) {
      newFiltered.push(item.item);
    }
    setFilteredStations(newFiltered);
    setStationSearch(name);
  };

  useEffect(() => {
    renderProjects(sortedProjects, sortState);
  }, [listView, JSON.stringify(expantionMap)]);

  useEffect(() => {
    handleSort(sortState);
  }, [JSON.stringify(filtered)]);

  useEffect(() => {
    handleAASort(aaSortState);
  }, [JSON.stringify(filteredAAs)]);

  useEffect(() => {
    setFilteredStations(stationData)
    setProjectStations(stationData)
  }, [JSON.stringify(stationData)])

  // useEffect(() => {
  //   if (selectedApp === "ecoscan") {
  //     setAASortState("date")
  //     handleAASort("date")
  //   }
  // }, [selectedApp])

  const handleSort = async (sort) => {
    try {
      const newList = filtered.filter((project) => (project.archived === undefined || !project.archived) && project.users.some(user => user.email === userEmail));
      setSortState(sort);
      switch (sort) {
        case 'name':
          await newList.sort((a, b) => {
            if (!a.projectName) a.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.projectName) b.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.projectName.toLowerCase() < b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return -1;
            }
            if (a.projectName.toLowerCase() > b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return 1;
            }
            if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
            if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
            return 0;
          });
          break;
        case 'client':
          await newList.sort((a, b) => {
            if (!a.projectClient) a.projectClient = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.projectClient) b.projectClient = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';

            if (a.projectClient.toLowerCase() < b.projectClient.toLowerCase()) {
              if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
              if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
              return -1;
            }
            if (a.projectClient.toLowerCase() > b.projectClient.toLowerCase()) {
              if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
              if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
              return 1;
            }
            if (a.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectClient = 'No Client';
            if (b.projectClient === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectClient = 'No Client';
            return 0;
          });
          break;
        case 'number':
          await newList.sort((a, b) => {
            if (!a.projectNumber) a.projectNumber = 99999999999;
            if (!b.projectNumber) b.projectNumber = 99999999999;
            if (a.projectNumber < b.projectNumber) {
              if (a.projectNumber === 99999999999) a.projectNumber = 'No Number';
              if (b.projectNumber === 99999999999) b.projectNumber = 'No Number';
              return -1;
            }
            if (a.projectNumber > b.projectNumber) {
              return 1;
            }
            return 0;
          });
          break;
        case 'folder':
          await newList.sort((a, b) => {
            if (!a.folder) a.folder = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.folder) b.folder = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.folder.toLowerCase() < b.folder.toLowerCase()) {
              if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
              if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
              return -1;
            }
            if (a.folder.toLowerCase() > b.folder.toLowerCase()) {
              if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
              if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
              return 1;
            }
            if (a.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.folder = 'No Folder';
            if (b.folder === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.folder = 'No Folder';
            return 0;
          });
          break;
        case 'favorite':
          await newList.sort((a, b) => {
            if (!a.projectName) a.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.projectName) b.projectName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.projectName.toLowerCase() < b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return -1;
            }
            if (a.projectName.toLowerCase() > b.projectName.toLowerCase()) {
              if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
              if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
              return 1;
            }
            if (a.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.projectName = 'No Name';
            if (b.projectName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.projectName = 'No Name';
            return 0;
          });
          break;
        default:
          return;
      }
      let curValue = [];
      let newSorted = [];
      const favorites = [];
      const nonFavorites = [];
      for (const idx in newList) {
        const sortMap = {
          number: 'projectNumber',
          client: 'projectClient',
          name: 'projectName',
          folder: 'folder',
        };
        const project = newList[idx];
        if (sort === 'favorite') {
          if (newList[idx].favorite === true) {
            favorites.push(newList[idx]);
          } else {
            nonFavorites.push(newList[idx]);
          }
          newSorted = [favorites, nonFavorites];
        } else {
          if (sort === 'name') {
            if (!curValue.length) {
              curValue.push(project);
            } else if (
              newList[idx - 1] &&
              project[sortMap[sort]][0].toLowerCase() === newList[idx - 1][sortMap[sort]][0].toLowerCase()
            ) {
              curValue.push(project);
            } else {
              newSorted.push(curValue);
              curValue = [project];
            }
          } else {
            if (!curValue.length) {
              curValue.push(project);
            } else if (newList[idx - 1] && project[sortMap[sort]] === newList[idx - 1][sortMap[sort]]) {
              curValue.push(project);
            } else {
              newSorted.push(curValue);
              curValue = [project];
            }
          }
        }
      }
      if (curValue.length) {
        newSorted.push(curValue);
        curValue = [];
      }
      console.log("SORTED", newSorted);
      setSortedProjects(newSorted);
      await renderProjects(newSorted, sort);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAASort = async (sort) => {
    try {
      const newList = filteredAAs.filter((project) => project.archived === undefined || !project.archived);
      setAASortState(sort);
      switch (sort) {
        case 'name':
          await newList.sort((a, b) => {
            if (!a.aaName) a.aaName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.aaName) b.aaName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.aaName.toLowerCase() < b.aaName.toLowerCase()) {
              if (a.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.aaName = 'No Name';
              if (b.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.aaName = 'No Name';
              return -1;
            }
            if (a.aaName.toLowerCase() > b.aaName.toLowerCase()) {
              if (a.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.aaName = 'No Name';
              if (b.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.aaName = 'No Name';
              return 1;
            }
            if (a.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.aaName = 'No Name';
            if (b.aaName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.aaName = 'No Name';
            console.log(a.aaName);
            return 0;
          });
          break;
        case 'biologist':
          await newList.sort((a, b) => {
            if (!a.leadBiologist) a.leadBiologist = { name: 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' };
            if (!b.leadBiologist) b.leadBiologist = { name: 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' };

            if (a.leadBiologist.name.toLowerCase() < b.leadBiologist.name.toLowerCase()) {
              if (a.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.leadBiologist.name = 'No Lead Biologist';
              if (b.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.leadBiologist.name = 'No Lead Biologist';
              return -1;
            }
            if (a.leadBiologist.name.toLowerCase() > b.leadBiologist.name.toLowerCase()) {
              if (a.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.leadBiologist.name = 'No Lead Biologist';
              if (b.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.leadBiologist.name = 'No Lead Biologist';
              return 1;
            }
            if (a.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.leadBiologist.name = 'No Lead Biologist';
            if (b.leadBiologist.name === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.leadBiologist.name = 'No Lead Biologist';
            return 0;
          });
          break;
        case 'date':
          await newList.sort((a, b) => {
            if (!a.date) a.date = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (!b.date) b.date = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
            if (a.date < b.date) {
              if (a.date === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.date = 'No Date';
              if (b.date === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.date = 'No Date';
              return -1;
            }
            if (a.date > b.date) {
              return 1;
            }
            return 0;
          });
          break;
        default:
          return;
      }
      let curValue = [];
      const newSorted = [];
      // for (const idx in newList) {
      //   const sortMap = {
      //     "date": "date",
      //     "biologist": "leadBiologist",
      //     "name": "aaName",
      //   }
      //   const project = newList[idx]
      //   if (sort === "name") {
      //     if (!curValue.length ) {
      //       curValue.push(project)
      //     } else if ( newList[idx - 1] &&  project[sortMap[sort]][0] === newList[idx - 1][sortMap[sort]][0]) {
      //       curValue.push(project)
      //     } else {
      //       newSorted.push(curValue)
      //       curValue = [project]
      //     }
      //   } else {
      //     if (!curValue.length ) {
      //       curValue.push(project)
      //     } else if ( newList[idx - 1] &&  project[sortMap[sort]] === newList[idx - 1][sortMap[sort]]) {
      //       curValue.push(project)

      //     } else {
      //       newSorted.push(curValue)
      //       curValue = [project]
      //     }
      //   }
      // }
      // if (curValue.length) {
      //   newSorted.push(curValue)
      //   curValue = []
      // }
      setSortedAAs(newList);
      setFilteredAAs(newList);
      // await renderProjects(newSorted, sort)
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleDropdown = (status) => {
    setOpenDropdown(status);
    setShowMainNav(!status);
  };

  const renderProjects = async (sortedProjects, sortState) => {
    let result = [];
    let expantions = {};
    for (const idx in sortedProjects) {
      const sortMap = {
        number: 'projectNumber',
        client: 'projectClient',
        name: 'projectName',
        folder: 'folder',
        favorite: 'favorite',
      };
      const group = sortedProjects[idx];
      const expandable = [];
      const projectHeight = listView ? 121 : 154;
      const projectWidth = listView ? deviceWidth * 0.92 : deviceWidth / 2 - 28;
      const projectVerticalMargin = listView ? 8 : 10;
      const projectTotalVerticalMargin = projectVerticalMargin * 2;

      group.forEach((project, idx) => {
        expandable.push(
          <View
            key={project.projectID}
            style={{
              marginVertical: projectVerticalMargin,
              height: projectHeight,
              width: projectWidth,
              marginHorizontal: 5,
            }}
          >
            <Project
              favorite={project.favorite}
              projObj={project}
              key={idx}
              projectName={project.projectName}
              projectID={project.projectID}
              showMore={true}
            />
          </View>
        );
      });
      const label =
        sortState === 'favorite' ?
          group[0][sortMap[sortState]] === true ?
            'Favorites'
          : 'Non-Favorites'
        : group[0][sortMap[sortState]];
      result.push(
        <>{!expantionMap.length ? <View
          key={`${idx}label`}
          style={{
            marginBottom: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontFamily: 'Poppins-Medium',
              fontSize: 16,
              color: '#f1f1f1',
              maxWidth: expandable.length > 10 ? getResponsiveWidth(285) : getResponsiveWidth(358),
            }}
          >
            {sortState === 'name' ? label.toUpperCase()[0] : label}
          </Text>
          {expandable.length > 10 ?
            <TouchableOpacity
              onPress={() => {
                setExpantionMap(expantionMap === label ? "" : label);
                setFiltered(
                  expantionMap === label ? projects : filtered.filter((project) => project[sortMap[sortState]] === label)
                );
              }}
            >
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: 14 }}>
                {expantionMap === label ? 'View Less' : 'View All'}
              </Text>
            </TouchableOpacity>
          : null}
        </View> : null}</>
      );
      const expandedHeight =
        listView ?
          (projectHeight + projectTotalVerticalMargin) * expandable.length
        : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1);
      const collapsedHeight =
        listView ? (projectHeight + projectTotalVerticalMargin) * 10 : (projectHeight + projectTotalVerticalMargin) * 5;
      result.push(
        <View
          key={result.length}
          style={{
            overflow: 'hidden',
            marginBottom: listView ? 48 : 44,
            height: expantionMap === label || expandable.length < 10 ? expandedHeight : collapsedHeight,
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent:
              expandable.length % 2 === 0 ? 'space-evenly'
              : listView ? 'space-evenly'
              : 'flex-start',
          }}
        >
          {expandable}
        </View>
      );
    }
    setRenderedProjects(result);
  };

  const renderAAs = () => {
    return sortedAAs.map((aa, idx) => {
      const projectHeight = listView ? 121 : 154;
      const projectWidth = listView ? deviceWidth * 0.92 : deviceWidth / 2 - 28;
      const projectVerticalMargin = listView ? 8 : 10;
      const projectTotalVerticalMargin = projectVerticalMargin * 2;
      return (
        <View key={idx} style={{ marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth }}>
          <SubProject
            showMore={true}
            key={idx}
            subProjectID={aa.aaID}
            idx={idx}
            subProjectName={aa.aaName}
            projectName={projects.filter((project) => project.projectID === projectID)[0].projectName}
            info={aa.confinedState ? 'Confined' : 'Non-Confined'}
            date={aa.date}
            createor={aa.name}
            app='ecoscan'
          />
        </View>
      );
    });
  };

  const renderStations = () => {
    return filteredStations.filter((project) => project.archived === undefined || !project.archived).map((station, idx) => {
      let displayDate = '';
      if (station.stationData) {
        const dates = Object.keys(station.stationData);
        let earliest = Infinity;
        for (const date of dates) {
          const curDate = parseInt(date.replace(/-/g, ''));
          if (curDate < earliest) {
            earliest = curDate;
            displayDate = date;
          }
        }
      }
      const projectHeight = listView ? 121 : 154;
      const projectWidth = listView ? deviceWidth * 0.92 : deviceWidth / 2 - 28;
      const projectVerticalMargin = listView ? 8 : 10;
      return (
        <View key={idx} style={{ marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth }}>
          <SubProject
            showMore={true}
            key={idx}
            subProjectID={station.stationID}
            idx={idx}
            subProjectName={station.stationName}
            projectName={projects.filter((project) => project.projectID === projectID)[0].projectName}
            info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${
              station.coordinates.length ? station.coordinates[1] : ''
            })`}
            date={displayDate}
            creator={station.name}
            app='ecosnap'
          />
        </View>
      );
    });
  };

  const projectPage = (
    <>
      <View style={{ ...gridArea(844, 9, [76, 1, 118, 8]) }}>
        {!searching ?
          <Text style={{ ...styles.headerText }}>Projects</Text>
        : null}
      </View>
      {!searching ?
        <View
          style={{ ...gridArea(844, 9, [87, 7, 108, 8]), flexDirection: 'row', justifyContent: 'flex-end', zIndex: 10 }}
        >
          {true ?
            <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
              {!listView ?
                <EcoRow />
              : <EcoGrid />}
            </TouchableOpacity>
          : null}
          <TouchableOpacity
            style={{ marginLeft: 20 }}
            onPress={() => {
              setFiltered([]);
              setProjectSearch('');
              setSearching(true);
              setShowMainNav(false);
            }}
          >
            <EcoSearch />
          </TouchableOpacity>
        </View>
      : null}
      {searching && !projectID.length ?
        <View
          style={{
            ...gridArea(844, 9, [68, 1, 112, 8]),
            ...styles.searchBarView,
            borderColor: searchFocusState ? '#3886C7' : '#696969',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Pressable
            onPress={() => {
              setFiltered(projects);
              setProjectSearch('');
              setSearching(false);
              setShowMainNav(true);
            }}
            style={{ ...styles.searchButtonPadding }}
          >
            <EcoSearchBackArrow />
          </Pressable>
          <TextInput
            autoFocus={true}
            onBlur={() => setSearchFocusState(false)}
            onFocus={() => setSearchFocusState(true)}
            placeholder='Search Project'
            placeholderTextColor={styles.searchBarPlaceholderText.color}
            placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
            style={{ ...styles.searchBar, ...styles.searchBarInputText }}
            value={projectSearch}
            onChangeText={handleProjectSearch}
          />
          <Pressable
            onPress={() => {
              handleProjectSearch('');
            }}
            style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
          >
            <EcoClearAll />
          </Pressable>
        </View>
      : null}
      {searching ?
        <View
          style={{
            ...gridArea(844, 9, [138, 7, 155, 8]),
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 10,
          }}
        >
          <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
            {!listView ?
              <EcoRow />
            : <EcoGrid />}
          </TouchableOpacity>
        </View>
      : null}
      {/* <TextInput placeholder="Search AA" style={{borderWidth: 1}} value={aaSearch} onChangeText={handleAASearch} />
      <TextInput placeholder="Search Station" style={{borderWidth: 1}} value={stationSearch} onChangeText={handleStationSearch} /> */}
      {!searching ?
        <View style={{ ...gridArea(844, 9, [154, 1, 200, 8]), zIndex: 100 }}>
          <TouchableOpacity
            style={{
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 6,
              borderWidth: 1,
              borderColor: '#696969',
              backgroundColor: 'black',
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#0d0d0d',
            }}
            onPress={() => handleToggleDropdown(true)}
          >
            <Text style={{ color: '#f1f1f1', fontSize: 13, fontFamily: 'Poppins-Regular' }}>
              {
                [
                  { label: 'Project Name', value: 'name' },
                  { label: 'Project Client', value: 'client' },
                  { label: 'Project Number (Numeric Order)', value: 'number' },
                  { label: 'Folder', value: 'folder' },
                  { label: 'Favorite', value: 'favorite' },
                ].filter((item) => item.value === sortState)[0].label
              }
            </Text>
            <View style={{ marginLeft: 22 }}>
              <EcoSnapDropDownArrow />
            </View>
          </TouchableOpacity>
        </View>
      : null}

      {/* {showCreatePage ? <Button title="Submit" onPress={() => handleCreateProject(newName, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)} /> : null} */}
      <View style={{ ...gridArea(844, 9, [!searching ? 50 : 110, 1, !searching ? 618: 844, 8]) }}>
        <ScrollView stickyHeaderIndices={expantionMap.length ? [0] : null} style={{ height: '100%', position: 'absolute', marginTop: 40, top: !searching ? 140 : 20 }}>
          {expantionMap.length ? <View><View
            style={{
              backgroundColor: '#1e1e1e',
              marginBottom: 8,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text
              numberOfLines={1}
              style={{
                fontFamily: 'Poppins-Medium',
                fontSize: 16,
                color: '#f1f1f1',
                maxWidth: getResponsiveWidth(285),
              }}
            >
              {sortState === 'name' ? expantionMap.toUpperCase()[0] : expantionMap}
            </Text>
            <TouchableOpacity
                onPress={() => {
                  setExpantionMap("");
                  setFiltered(
                    projects
                  );
                }}
            >
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: 14 }}>
                View Less
              </Text>
            </TouchableOpacity>
          </View></View> : null}
          <Pressable>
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
          </Pressable>
        </ScrollView>
      </View>
    </>
  );

  const appPage = (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 500, ...styles.backgroundC }}>
      <View
        style={{
          ...gridArea(844, 9, [87, 1, 108, 8]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setProjectID('');
          }}
          style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-start' }}
        >
          <EcoBack />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setIsModalVisible(!isModalVisible);
            setModalProjectID(projectID);
            setShowMainNav(false);
          }}
          style={{ width: 50, height: 50, justifyContent: 'center', alignItems: 'flex-end' }}
        >
          <EcoMore />
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [140, 1, 173, 8]) }}>
        {projectID.length && filtered.length ?
          <Text numberOfLines={1} style={{ ...styles.header2, width: 358 }}>
            {filtered.filter((project) => project.projectID === projectID)[0].projectName}
          </Text>
        : null}
      </View>
      <View style={{ ...gridArea(844, 9, [213, 1, 331, 8]), flexDirection: 'row', justifyContent: 'space-between' }}>
        <AppPageItem locked={true} app='ecoscan' appName='ecoScan' assetObj={filteredAAs} appColor='#A9C7E1' />
        <AppPageItem
          locked={orgs.filter((org) => org.orgCode === orgCode)[0].assigned.ecoSnap !== true}
          app='ecosnap'
          appName='ecoSnap'
          assetObj={filteredStations}
          appColor='#BFACE4'
        />
      </View>
      <View
        style={{
          ...gridArea(844, 9, [355, 1, 473, 8]),
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 24,
        }}
      >
        <AppPageItem
          locked={orgs.filter((org) => org.orgCode === orgCode)[0].assigned.ecoDocs !== true}
          app='ecodocs'
          appName='ecoDocs'
          assetObj={filteredAAs}
          appColor='#DCC38C'
        />
      </View>
    </View>
  );

  const assetPage = () => {
    switch (selectedApp) {
      case 'ecoscan':
        return (
          <View
            style={{
              height: deviceHeight,
              width: deviceWidth,
              position: 'absolute',
              top: 0,
              left: 0,
              backgroundColor: 'gray',
              zIndex: 500,
            }}
          >
            <View style={{ ...gridArea(844, 9, [104, 1, 140, 8]), zIndex: 100 }}>
              <DropDownPicker
                style={{ ...styles.sortingDropdown }}
                textStyle={{ ...styles.dropdownFont }}
                open={openDropdown}
                value={aaSortState}
                items={[
                  { label: 'AA Name', value: 'name', containerStyle: { ...styles.dropdownExpanded } },
                  { label: 'Lead Biologist', value: 'biologist', containerStyle: { ...styles.dropdownExpanded } },
                  { label: 'Date', value: 'dae', containerStyle: { ...styles.dropdownExpanded } },
                ]}
                setOpen={setOpenDropdown}
                // setValue={setSortState}
                onSelectItem={(item) => handleAASort(item.value)}
                zIndex={999999}
                theme='DARK'
              />
            </View>
            <View style={{ ...gridArea(844, 9, [286, 1, 740, 8]) }}>
              <ScrollView>
                <Pressable>
                  <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-evenly' }}>
                    {renderAAs()}
                  </View>
                </Pressable>
              </ScrollView>
            </View>
            <Button title='Back' onPress={() => setSelectedApp('')} />
          </View>
        );
      case 'ecosnap':
        return (
          <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 500, backgroundColor: '#1e1e1e' }}>
            {!searching ?
              <View style={{ ...gridArea(844, 9, [87, 1, 844, 8]) }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => setSelectedApp('')}>
                    <EcoBack />
                  </TouchableOpacity>
                  <View style={{ alignItems: 'center', flexDirection: 'row' }}>
                    {true ?
                      <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
                        {!listView ?
                          <EcoRow />
                        : <EcoGrid />}
                      </TouchableOpacity>
                    : null}
                    <TouchableOpacity
                      style={{ marginLeft: 20 }}
                      onPress={() => {
                        setSearching(true), setShowMainNav(false);
                      }}
                    >
                      <EcoSearch />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={{ marginTop: 30 }}>
                  <Text style={{ ...styles.header2 }}>Photo Stations</Text>
                </View>
                <View style={{ marginTop: 8 }}>
                  <Text numberOfLines={1} style={{ ...styles.appNameText, width: 358 }}>
                    {selectedApp.length >= 4 ?
                      selectedApp.slice(0, 3) + selectedApp.charAt(3).toUpperCase() + selectedApp.slice(4)
                    : selectedApp}{' '}
                    - {filtered.find((project) => project.projectID === projectID) && filtered.filter((project) => project.projectID === projectID)[0].projectName}
                  </Text>
                </View>
                {projects.find(i => i.projectID === projectID).users.find(user => user.email === userEmail).create && <View style={{ marginTop: 36 }}>
                  <TouchableOpacity
                    onPress={() => {
                      setBuffering(true);
                      setPopulateCreatePage(true), setShowCreatePage(true);
                    }}
                  >
                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: 14 }}>New Asset +</Text>
                  </TouchableOpacity>
                </View>}
              </View>
            : null}
            <View style={{ ...gridArea(844, 9, [!searching ? 286 : 170, 1, !searching ? 735: 844, 8]) }}>
        <ScrollView style={{ height: '100%' }}>
                <Pressable>
                  <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between' }}>
                    {renderStations()}
                  </View>
                </Pressable>
              </ScrollView>
            </View>
            {searching ?
              <View
                style={{
                  ...gridArea(844, 9, [68, 1, 112, 8]),
                  ...styles.searchBarView,
                  borderColor: searchFocusState ? '#3886C7' : '#696969',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Pressable
                  onPress={() => {
                    setFilteredStations(projectStations);
                    setStationSearch('');
                    setSearching(false);
                    setShowMainNav(true);
                  }}
                  style={{ ...styles.searchButtonPadding }}
                >
                  <EcoSearchBackArrow />
                </Pressable>
                <TextInput
                  autoFocus={true}
                  onBlur={() => setSearchFocusState(false)}
                  onFocus={() => setSearchFocusState(true)}
                  placeholder='Search Station'
                  placeholderTextColor={styles.searchBarPlaceholderText.color}
                  placeholderStyle={styles.searchBarPlaceholderText.fontFamily}
                  style={{ ...styles.searchBar, ...styles.searchBarInputText }}
                  value={stationSearch}
                  onChangeText={handleStationSearch}
                />
                <Pressable
                  onPress={() => {
                    handleStationSearch('');
                  }}
                  style={{ ...styles.searchButtonPadding, position: 'absolute', right: 0 }}
                >
                  <EcoClearAll />
                </Pressable>
              </View>
            : null}
            {searching ?
              <View
                style={{
                  ...gridArea(844, 9, [138, 7, 155, 8]),
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  zIndex: 10,
                }}
              >
                <TouchableOpacity onPress={() => setListView((prev) => !prev)}>
                  {!listView ?
                    <EcoRow />
                  : <EcoGrid />}
                </TouchableOpacity>
              </View>
            : null}
          </View>
        );
      default:
        return (
          <View
            style={{
              height: deviceHeight,
              width: deviceWidth,
              position: 'absolute',
              top: 0,
              left: 0,
              backgroundColor: 'purple',
              zIndex: 50,
            }}
          ></View>
        );
    }
  };

  const renderProjectPage = () => {
    if (projectID.length && !selectedApp.length) {
      return appPage;
    } else if (projectID.length && selectedApp.length) {
      return assetPage();
    }
  };

  return (
    <>
      <View style={{ ...styles.page, height: deviceHeight, width: deviceWidth, position: 'relative' }}>
        <Modal app={selectedApp.length ? selectedApp : 'ecosphere'} />
        {/* <TouchableOpacity onPress={() => setShowAddAssetState('ecosnap')}><Text>Add Station</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setShowAddAssetState('ecoscan')}><Text>Add AA</Text></TouchableOpacity> */}
        {/* {showCreatePage ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : null} */}
        {projectPage}
        {projectID.length ? renderProjectPage() : null}
      </View>

      {openDropdown ?
        <Picker
          toggler={handleToggleDropdown}
          set={handleSort}
          selected={sortState}
          name='Sorting - Projects'
          items={[
            { label: 'Project Name', value: 'name' },
            { label: 'Project Client', value: 'client' },
            { label: 'Project Number (Numeric Order)', value: 'number' },
            { label: 'Folder', value: 'folder' },
            { label: 'Favorite', value: 'favorite' },
          ]}
        />
      : null}
    </>
  );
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
    fontFamily: 'Poppins-SemiBold',
  },
  subheaderText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
  },
  header2: {
    color: '#F1F1F1',
    fontSize: 22,
    fontFamily: 'Poppins-SemiBold',
  },
  appName: {
    color: '#1e1e1e',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  assetButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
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
    overflow: 'auto',
    flex: 1,
  },
  addAssetButton: {
    padding: 9,
    backgroundColor: '#f6f6f6',
    borderRadius: 7,
  },
  mainNav: {
    position: 'relative',
    bottom: 0,
    left: 0,
    borderWidth: 1,
    flex: 0.1,
    backgroundColor: 'gray',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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
    color: '#7c7c7c',
  },
  searchBarInputText: {
    fontSize: 14,
    fontFamily: 'Lato-Regular',
    color: '#f1f1f1',
  },
  dropdownFont: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#f1f1f1',
  },
  dropdownExpanded: {
    backgroundColor: '#0d0d0d',
    paddingHorizontal: 16,
    borderLeftColor: '#696969',
    borderRightColor: '#696969',
    borderWidth: 1,
  },

  dropdownExpandedEnd: {
    backgroundColor: '#0d0d0d',
    paddingHorizontal: 16,
    borderLeftColor: '#696969',
    borderRightColor: '#696969',
    borderBottomColor: '#696969',
    borderWidth: 1,
  },
  backgroundC: {
    backgroundColor: '#1e1e1e',
  },
  appNameText: {
    color: '#cccccc',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
});

export default Projects;
