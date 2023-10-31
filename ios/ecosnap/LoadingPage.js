import React, { useEffect } from "react";
import LoadingScreen from 'loading-page'
import { useGlobalState } from "./Context";
import AWS from 'aws-sdk';
import { useUniversalState } from "../Context";

AWS.config.update({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
});

const LoadingPage = (props) => {
    const {getStations, setPage, setProjectName, setOmnibarSelectionState, setCurStation, setDate1, setDate2} = useGlobalState()
    const {stationID, projectID} = useUniversalState()
    
    const cleanData = async () => {
        await fetch(`${process.env.REACT_APP_ECOSNAP_PROXY}/project/clean-data`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
            },
            body: JSON.stringify({
                projectID: projectID,
            }),
        })
    }
    const onMount = async () => {
        // await cleanData()
        let projects
        try {
            projects = await getStations(true)
        } catch (err) { 
            console.log(err)
        }
        if (projects.some(project => project.stationID === stationID)) {
            const station = projects.filter(project => project.stationID === stationID)[0]
            setOmnibarSelectionState(station.stationData ? 'photos' : 'create')
            setCurStation(station)
            station.stationData && setDate1(Object.keys(station.stationData)[0])
            station.stationData && setDate2(Object.keys(station.stationData)[0])
        }
        setProjectName(localStorage.getItem('projectName'))
        setPage(1)
    }
    useEffect(() => {
        onMount()
    }, [])
    return (
        <LoadingScreen />
    )
}

export default LoadingPage