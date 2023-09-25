import { createOrg, joinOrg } from "./fetchHelpers";

export const getOrgCode = (setOrgCode, setChoiceState) => {
    const codeString = localStorage.getItem('orgCode');
    const orgCodeString = JSON.parse(codeString);
    setOrgCode(orgCodeString)
    if (orgCodeString) {
        setChoiceState(2)
    }
};

export const handleJoinOrg = async (role, userEmail, setPageState, orgCode, setPage = true) => {
    await joinOrg(userEmail, orgCode, role)
    setPage && setPageState(3)
}

export const handleCreateOrg = async (orgTier, orgName, setOrgCode, setPageState, userEmail, setPage = true) => {
    const newOrgCode = [...Array(16)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('')
    const createdOrg = await createOrg(newOrgCode, orgTier, orgName)
    setOrgCode(newOrgCode)
    localStorage.setItem('customerID', JSON.stringify(createdOrg.customerID))
    await handleJoinOrg(0, userEmail, setPageState, newOrgCode, false)
    setPage && setPageState(3)
}