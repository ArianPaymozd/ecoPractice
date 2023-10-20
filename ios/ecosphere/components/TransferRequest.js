import { Button, Text, TextInput, View } from "react-native";
import { useGlobalState } from "../Context";
import { useEffect, useState } from "react";
import { gridArea } from "../helpers/layoutHelpers";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TransferRequest = () => {

    const {deviceHeight, deviceWidth, orgCode, orgs, setHasRequest, hasRequest, setPageState} = useGlobalState()
    const [org, setOrg] = useState({})
    const [transfering, setTransfering] = useState(false)
    const REACT_APP_ECOSPHERE_SERVER="https://ecoanalytics.org"

    useEffect(() => {
      console.log("ASDASD")
      const curOrg = orgs.filter(org => org.orgCode === orgCode)[0]
      setOrg(curOrg)
      console.log("REQUEST", hasRequest, curOrg)
    }, [])

    const modalStyle = {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        backgroundColor: '#37393d',
        borderRadius: 6,
        boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
        zIndex: 2
      };

    const handleAcceptRequest = async () => {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/accept`, {
        method: "POST",
        headers: {
          'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            orgCode: orgCode
        })
      })
      setHasRequest(false)
      setPageState(2)
    }

    const handleDenyRequest = async () => {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/org/deny`, {
        method: "POST",
        headers: {
          'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            orgCode: orgCode
        })
      })
      setHasRequest(false)
      setPageState(2)
    }
    if (!hasRequest) return

    return (
        <>
          {!transfering 
            ? <View style={{...modalStyle, ...gridArea(40, 9, [12, 1, 28, 8]),}}>
                <Text>Urgent: Pending Transfer Request</Text>
                <Text>{Object.keys(org).length ? org.transferRequests[0].user : null} is requesting ownership of ecoAnalytics. You currently have 1 week to respond. Failing to do so will result in ownership being transferred to {Object.keys(org).length ? org.transferRequests[0].user : null}. Please select your response below. </Text>
                <Button title="Accept Request" onPress={() => setTransfering(true)} />
                <Button title="Deny Request" onPress={() => handleDenyRequest()} />
              </View>
            : <View style={{...gridArea(40, 9, [15, 1, 25, 8]), backgroundColor: '#37393d', zIndex: 2}}>
              <Text>ARE YOU SURE?</Text>
              <Text>Are you sure you want to transfer ownership of ecoAnalytics?</Text>
              <Button title="Return" onPress={() => setTransfering(false)}/>
              <Button title="Accept Request" onPress={() => handleAcceptRequest()}/>
            </View>}
        </>
    )
}

export default TransferRequest