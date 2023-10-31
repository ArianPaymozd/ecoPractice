import Button from "button"
import { useEffect, useState } from "react"
import { useGlobalState } from "../Context"
import TextField from "text-field"
import { createOrg, joinOrg } from "../helpers/fetchHelpers"
import { getOrgCode, handleCreateOrg, handleJoinOrg } from "../helpers/orgHelpers"
import { useUniversalState } from "../../Context"

 const OrgJoin = (props) => {
    const {orgCode, orgName, orgTier, setOrgCode, setOrgName, setOrgTier, setPageState} = useGlobalState()
    const {userEmail} = useUniversalState()
    const [choiceState, setChoiceState] = useState(0)


    useEffect(() => {
        getOrgCode(setOrgCode, setChoiceState)
    }, [])


    const joinChoice = (<div>
        <Button text="Create" handler={() => setChoiceState(1)} />
        <Button text="Join" handler={() => setChoiceState(2)} />
    </div>)

    const join = (
        <div>
            <TextField placeholder="org code" string={orgCode} stringHandler={setOrgCode} />
            <Button text="Join" handler={() => handleJoinOrg(2, userEmail, setPageState, orgCode)} />
        </div>
    )

    const create = (
        <div>
            <TextField placeholder="Org Name" string={orgName} stringHandler={setOrgName} />
            <div>
                <Button text="Tier 1" handler={() => setOrgTier(1)} />
                <Button text="Tier 2" handler={() => setOrgTier(2)} />
                <Button text="Tier 3" handler={() => setOrgTier(3)} />
            </div>
            <Button text="Create" handler={() => handleCreateOrg(orgTier, orgName, setOrgCode, setPageState, userEmail)} />
        </div>
    )

    const render = [joinChoice, create, join]


    return (
        <>
            {render[choiceState]}
        </>
    )
 }

 export default OrgJoin