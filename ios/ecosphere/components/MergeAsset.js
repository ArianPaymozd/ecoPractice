import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { gridArea } from "../../layoutHelpers"
import { useUniversalState } from "../../Context"
import EcoRow from '../assets/icons/EcoRow.svg';
import EcoGrid from '../assets/icons/EcoGrid.svg';
import EcoSearch from '../assets/icons/EcoSearch.svg';
import EcoMore from '../assets/icons/EcoMore.svg';
import EcoBack from '../assets/icons/EcoBack.svg';
import EcoSnapDropDownArrow from '../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { useGlobalState } from "../Context";
import { useEffect, useState } from "react";
import Project from "./Project";
import Picker from "../../Picker";
import SubProject from "./SubProject";
import Config from '../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg, getProjects } from "../helpers/fetchHelpers";
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const MergeAsset = ({toggler}) => {
    const {userEmail, getResponsiveWidth, getResponsiveHeight, orgs, orgCode, projects, projectID, setBuffering, firstName, lastName, setOrgCode, setOrgs, setLogo, setPopupMsgState, setClearPopupState } = useUniversalState()
    const {listView, setListView, modalProjectID, filtered, setFiltered, projectStations, filteredStations, setFilteredStations, getProjectStations, setProjects, setProjectID, setHasRequest} = useGlobalState()
    const [projectSortState, setProjectSortState] = useState('number');
    const [stationSortState, setStationSortState] = useState('name up');
    const [sortedProjects, setSortedProjects] = useState([]);
    const [sortedStations, setSortedStations] = useState([]);
    const [renderedProjects, setRenderedProjects] = useState([]);
    const [projectDropdown, setProjectDropdown] = useState(false);
    const [stationDropdown, setStationDropdown] = useState(false)
    const [orgDropdown, setOrgDropdown] = useState(false)
    const [expantionMap, setExpantionMap] = useState("");
    const [mergeProjectID, setMergeProjectID] = useState(null)
    const [modalAsset, setModalAsset] = useState(null)
    const [selectedAsset, setSelectedAsset] = useState(null)
    const [modalProjects, setModalProjects] = useState(projects)
    const [modalFiltered, setModalFiltered] = useState(filtered)
    const [modalOrgCode, setModalOrgCode] = useState(orgCode)

    const projectSortData = [
        { label: 'Project Name', value: 'name' },
        { label: 'Project Client', value: 'client' },
        { label: 'Project Number', value: 'number' },
        { label: 'Folder', value: 'folder' },
        { label: 'Favorite', value: 'favorite' },
    ]

    const stationSortData = [
        { label: 'Station Name (Ascending)', value: 'name up' },
        { label: 'Station Name (Descending)', value: 'name down' },
    ]

    useEffect(() => {
        handleSort('number')
        setModalAsset(projectStations.find(project => project.stationID === modalProjectID))
    }, [])

    useEffect(() => {handleStationSort(stationSortState)}, [JSON.stringify(filteredStations)])

    useEffect(() => {handleSort(projectSortState)}, [JSON.stringify(modalFiltered)])

    const handleSendRequest = async () => {
        const data = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/add-request`, {
            method: 'POST',
            headers: {
                Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                newProjectID: projectID,
                newAssetID: modalAsset.stationID,
                projectID: mergeProjectID,
                assetID: selectedAsset.stationID,
                assetName: selectedAsset.stationName,
                newAssetName: modalAsset.stationName,
                destination: 'asset',
                user: {
                    name: `${firstName} ${lastName}`, 
                    email: userEmail
                },
                org: {
                    orgCode: modalOrgCode,
                    orgName: orgs.find(org => org.orgCode === modalOrgCode).orgName
                },
                newOrg: {
                    orgCode: orgCode,
                    orgName: orgs.find(org => org.orgCode === orgCode).orgName
                }
            })
        });
        if (data.ok) {
            await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode)
            toggler(false)
            handleSelectedProject(projectID, false)
            setPopupMsgState({ message: 'Merge request sent', success: true });
            setClearPopupState(true);
        } else {
            setPopupMsgState({ message: 'Merge request failed to send', success: false });
            setClearPopupState(true);
        }
    }

    const handleOrgSwitch = async (orgCode) => {
        setModalOrgCode(orgCode)
        const projectsArr = await getProjects(orgCode);
        setModalProjects(projectsArr[0].projObj);
        setModalFiltered(projectsArr[0].projObj);
    }

    const handleSelectedProject = async (projectID, buffer=true) => {
        if (buffer) setBuffering(true);
        setMergeProjectID(projectID);
        // await getProjectAAs(projectID);
        await getProjectStations(projectID);
        if (buffer) setBuffering(false);
        // await getProjectDocs(projectID)
    };

    const handleBack = () => {
        if (mergeProjectID) {
            setMergeProjectID(null)
        } else {
            toggler(false)
            handleSelectedProject(projectID, false)
        }
    }

    const handleSort = async (sort) => {
        try {
        const newList = modalFiltered.length ? modalFiltered.filter((project) => (project.archived === undefined || !project.archived) && project.users.some(user => user.email === userEmail)) : [];
        setProjectSortState(sort);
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
        setSortedProjects(newSorted);
        setModalFiltered(newList);
        await renderProjects(newSorted, sort);
        } catch (err) {
        console.error(err);
        }
    };

    const handleStationSort = async (sort) => {
      try {
        const newList = filteredStations.filter((project) => project.archived === undefined || !project.archived);
        setStationSortState(sort);
        switch (sort) {
            case 'name up':
                await newList.sort((a, b) => {
                if (!a.stationName) a.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
                if (!b.stationName) b.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
                if (a.stationName.toLowerCase() < b.stationName.toLowerCase()) {
                    if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
                    if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
                    return -1;
                }
                if (a.stationName.toLowerCase() > b.stationName.toLowerCase()) {
                    if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
                    if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
                    return 1;
                }
                if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
                if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
                console.log(a.stationName);
                return 0;
                });
                break;
            case 'name down':
                await newList.sort((a, b) => {
                if (!a.stationName) a.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
                if (!b.stationName) b.stationName = 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz';
                if (a.stationName.toLowerCase() > b.stationName.toLowerCase()) {
                    if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
                    if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
                    return -1;
                }
                if (a.stationName.toLowerCase() < b.stationName.toLowerCase()) {
                    if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
                    if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
                    return 1;
                }
                if (a.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') a.stationName = 'No Name';
                if (b.stationName === 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz') b.stationName = 'No Name';
                console.log(a.stationName);
                return 0;
                });
                break;
            default:
                return;
        }
        setSortedStations(newList);
        setFilteredStations(newList);
      } catch (err) {
        console.error(err);
      }
    };

    const renderProjects = async (sortedProjects, sortState, listViewVal=listView) => {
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
        const projectHeight = listViewVal ? getResponsiveHeight(116) : getResponsiveHeight(154);
        const projectWidth = listViewVal ? getResponsiveWidth(358) : getResponsiveWidth(171);
        const projectVerticalMargin = listViewVal ? getResponsiveHeight(8) : getResponsiveHeight(10);
        const projectTotalVerticalMargin = projectVerticalMargin * 2;

        group.forEach((project, idx) => {
            expandable.push(
            <TouchableOpacity
                key={project.projectID}
                style={{
                    marginVertical: projectVerticalMargin,
                    height: projectHeight,
                    width: projectWidth,
                    marginRight: listViewVal ? 0 : idx % 2 === 0 ? getResponsiveWidth(15) : 0,
                }}
                onPress={(() => {
                    handleSelectedProject(project.projectID)
                })}
            >
                <View style={{ position: 'relative', zIndex: -1, pointerEvents: 'none' }}>
                    <Project
                        favorite={project.favorite}
                        projObj={project}
                        key={idx}
                        projectName={project.projectName}
                        projectID={project.projectID}
                        showMore={false}
                    />
                </View>
            </TouchableOpacity>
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
                marginBottom: getResponsiveHeight(12),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
            >
            <Text
                numberOfLines={1}
                style={{
                fontFamily: 'Poppins-Medium',
                fontSize: getResponsiveHeight(16),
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
                    expantionMap === label ? projects : modalFiltered.filter((project) => project[sortMap[sortState]] === label)
                    );
                }}
                >
                <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93ddff', fontSize: getResponsiveHeight(15) }}>
                    {expantionMap === label ? 'View Less' : 'View All'}
                </Text>
                </TouchableOpacity>
            : null}
            </View> : null}</>
        );
        const expandedHeight =
            listViewVal ?
            (projectHeight + projectTotalVerticalMargin) * expandable.length
            : (projectHeight + projectTotalVerticalMargin) * (expandable.length > 1 ? Math.ceil(expandable.length / 2) : 1);
        const collapsedHeight =
            listViewVal ? (projectHeight + projectTotalVerticalMargin) * 10 : (projectHeight + projectTotalVerticalMargin) * 5;
        result.push(
            <View
            key={result.length}
            style={{
                overflow: 'hidden',
                marginBottom: listViewVal ? getResponsiveHeight(48) : getResponsiveHeight(44),
                height: expantionMap === label || expandable.length < 10 ? expandedHeight : collapsedHeight,
                flexWrap: 'wrap',
                flexDirection: 'row',
                justifyContent:
                expandable.length % 2 === 0 ? 'space-evenly'
                : listViewVal ? 'space-evenly'
                : 'flex-start',
            }}
            >
            {expandable}
            </View>
        );
        }
        setRenderedProjects(result);
    };


    const renderStations = () => {
        return sortedStations.filter((project) => project.archived === undefined || !project.archived).map((station, idx) => {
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
        const projectHeight = listView ? getResponsiveHeight(116) : getResponsiveHeight(154);
        const projectWidth = listView ? getResponsiveWidth(358) : getResponsiveWidth(171);
        const projectVerticalMargin = listView ? getResponsiveHeight(8) : getResponsiveHeight(10);
        return (
            <Pressable onPress={() => setSelectedAsset(station)} key={idx} style={{ borderRadius: 7, borderWidth: selectedAsset && selectedAsset.stationID === station.stationID ? 2.5 : 0, borderColor: "#76B1CC", marginVertical: projectVerticalMargin, height: projectHeight, width: projectWidth, marginRight: listView ? 0 : idx % 2 === 0 ? getResponsiveWidth(15) : 0, }}>
                <View style={{ position: 'relative', zIndex: -1, pointerEvents: 'none' }}>
                    <SubProject
                        showMore={true}
                        key={idx}
                        subProjectID={station.stationID}
                        idx={idx}
                        subProjectName={station.stationName}
                        projectName={modalProjects.length && mergeProjectID ? modalProjects.filter((project) => project.projectID === mergeProjectID)[0].projectName : ""}
                        info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${
                        station.coordinates.length ? station.coordinates[1] : ''
                        })`}
                        date={displayDate}
                        creator={station.name}
                        app='ecosnap'
                    />
                </View>
            </Pressable>
        );
        });
    };

    const projectList = (
        <>
        
            <Text style={{color: "#CCCCCC", fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14), marginTop: getResponsiveHeight(40)}}>
                Locate the project with the asset you wish to merge into <Text style={{color: "#F1F1F1", fontFamily: 'Poppins-SemiBold'}}>{modalAsset && modalAsset.stationName}:</Text>
            </Text>
            <TouchableOpacity onPress={() => setProjectDropdown(true)} style={{height: getResponsiveHeight(46), borderRadius: 6, borderWidth: 1, borderColor: "#696969", backgroundColor: "#0D0D0D", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: getResponsiveWidth(16), marginTop: getResponsiveHeight(20)}}>
                <Text style={{color: "#F1F1F1", fontFamily: "Poppins-Regular", fontSize: getResponsiveHeight(14), marginRight: getResponsiveWidth(10)}}>
                    {projectSortData.find(i => i.value === projectSortState).label}
                </Text>
                <EcoSnapDropDownArrow width={getResponsiveWidth(15)} height={getResponsiveHeight(9)}  />
            </TouchableOpacity>
            <ScrollView style={{height: getResponsiveHeight(332), marginTop: getResponsiveHeight(32)}}>
                <Pressable>
                    {renderedProjects}
                </Pressable>
            </ScrollView>
        </>
    )

    const stationList = (
        <>
            <View style={{height: 1, backgroundColor: "#CCCCCC", marginTop: getResponsiveHeight(16), opacity: .6}} />
            <Text style={{fontFamily: "Poppins-SemiBold", fontSize: getResponsiveHeight(16), color: "#F1F1F1", marginTop: getResponsiveHeight(24)}}>
                {mergeProjectID && modalProjects.length && modalProjects.find(project => project.projectID === mergeProjectID).projectName}
            </Text>
            <Text style={{color: "#CCCCCC", fontFamily: 'Poppins-Regular', fontSize: getResponsiveHeight(14), marginTop: getResponsiveHeight(32)}}>
                Locate and confirm the asset you wish to merge into <Text style={{color: "#F1F1F1", fontFamily: 'Poppins-SemiBold'}}>{modalAsset && modalAsset.stationName}:</Text>
            </Text>
            <TouchableOpacity onPress={() => setStationDropdown(true)} style={{height: getResponsiveHeight(46), borderRadius: 6, borderWidth: 1, borderColor: "#696969", backgroundColor: "#0D0D0D", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: getResponsiveWidth(16), marginTop: getResponsiveHeight(20)}}>
                <Text style={{color: "#F1F1F1", fontFamily: "Poppins-Regular", fontSize: getResponsiveHeight(14), marginRight: getResponsiveWidth(10)}}>
                    {stationSortData.find(i => i.value === stationSortState).label}
                </Text>
                <EcoSnapDropDownArrow width={getResponsiveWidth(15)} height={getResponsiveHeight(9)}  />
            </TouchableOpacity>
            <ScrollView style={{height: getResponsiveHeight(332), marginTop: getResponsiveHeight(32)}}>
                <Pressable style={{flexWrap: 'wrap', flexDirection: 'row'}}>
                    {renderStations()}
                    <View style={{height: getResponsiveHeight(88), width: 1}} />
                </Pressable>
            </ScrollView>
            {selectedAsset && <TouchableOpacity onPress={() => {handleSendRequest()}}style={{position: "absolute", bottom: getResponsiveHeight(36), borderRadius: 29, backgroundColor: "#76B1CC", justifyContent: 'center', alignItems: 'center', height: getResponsiveHeight(52), width: getResponsiveWidth(358), left: getResponsiveWidth(16)}}>
                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: "#F1F1F1"}}>
                    Confirm
                </Text>
            </TouchableOpacity>}
        </>
    )

    return (
        <>
            <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 99999999999}} />
            <View style={{ ...gridArea(844, 9, [64, 0, 844, 9]), backgroundColor: "#1E1E1E", paddingHorizontal: getResponsiveWidth(16), borderTopRightRadius: 24, borderTopLeftRadius: 24, zIndex: 99999999999 }}>
                <View style={{marginTop: getResponsiveHeight(32), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <View style={{flexDirection: 'row'}}>
                        <TouchableOpacity onPress={() => {handleBack()}} style={{width: getResponsiveWidth(29), justifyContent: 'center', alignItems: "flex-start"}}>
                            <EcoBack width={getResponsiveWidth(12)} height={getResponsiveHeight(21)} />
                        </TouchableOpacity>
                        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(20), color: "#F1F1F1"}}>
                            Merge Asset
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <TouchableOpacity onPress={() => {setListView(!listView); renderProjects(sortedProjects, projectSortState, !listView)}} style={{marginRight: getResponsiveWidth(20)}}>
                            {!listView ? <EcoRow width={getResponsiveWidth(21)} height={getResponsiveHeight(21)} /> : <EcoGrid width={getResponsiveWidth(21)} height={getResponsiveHeight(21)} />}
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <EcoSearch width={getResponsiveWidth(21)} height={getResponsiveHeight(21)} />
                        </TouchableOpacity>
                    </View>
                </View>
                {!mergeProjectID && <TouchableOpacity onPress={() => setOrgDropdown(true)} style={{flexDirection: 'row', justifyContent: 'flex-center', alignItems: 'center', width: getResponsiveWidth(115), marginLeft: getResponsiveWidth(29), marginTop: getResponsiveHeight(12)}}>
                    <Text style={{color: "#CCCCCC", fontFamily: "Poppins-SemiBold", fontSize: getResponsiveHeight(14), marginRight: getResponsiveWidth(10)}}>
                        {orgs.find(org => org.orgCode === modalOrgCode).orgName}
                    </Text>
                    <EcoSnapDropDownArrow width={getResponsiveWidth(14)} height={getResponsiveHeight(8)}  />
                </TouchableOpacity>}
                {!mergeProjectID ? projectList : stationList}
            </View>
            {projectDropdown && <Picker
                toggler={setProjectDropdown}
                set={handleSort}
                selected={projectSortState}
                name='Sorting - Projects'
                items={projectSortData}
            />}
            {stationDropdown && <Picker
                toggler={setStationDropdown}
                set={handleStationSort}
                selected={stationSortState}
                name='Sorting - Stations'
                items={stationSortData}
            />}
            {orgDropdown && (
              <Picker
                set={handleOrgSwitch}
                name='Switch Organization'
                items={orgs.map((org) => {
                      return { label: org.orgName, value: org.orgCode };
                    })}
                selected={modalOrgCode}
                toggler={setOrgDropdown}
              />
            )}
        </>
    )
}

export default MergeAsset