import Button from "button"
import { useEffect, useState } from "react"
import { useGlobalState } from "../Context"
import { useUniversalState } from "../../Context"

const DistributeLicenses = ({ecosphere}) => {
    const [error, setError] = useState("")
    const [total, setTotal] = useState(0)
    const [available, setAvailable] = useState(0)
    const [users, setUsers] = useState([])
    const {orgCode, setProjects, setFiltered, setOrgCode, setOrgs, setLicense, orgs, getProjectAAs, getProjectStations, getProjectDocs} = useGlobalState()
    const {userEmail, setProjectID} = useUniversalState()
    const [assignedUsers, setAssignedUsers] = useState([])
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
      try {
        await getProjectDocs(projectID)
      } catch (error) {
        console.log(error)
      }
      
    }
    const getLicenseInfo = async () => {
      const licenseData = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/org/getLicenses`, {
        method: 'POST',
        headers: {
          'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            customerID: JSON.parse(localStorage.getItem('customerID'))
        })
      })
      const licenseInfo = await licenseData.json()
      setTotal(licenseInfo.totalLicenses)
      setAvailable(licenseInfo.availableLicenses)
      setUsers(licenseInfo.users)
      setAssignedUsers(licenseInfo.assignedUsers)
    }
  
    const handleSave = async () => {
      const saveAssigned = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/org/distribute`, {
        method: 'POST',
        headers: {
          'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            customerID: JSON.parse(localStorage.getItem('customerID')),
            assignedUsers: assignedUsers,
            orgCode: orgCode
        })
      })
      if (!saveAssigned.ok) {
        const error = await saveAssigned.json()
        setError(error)
      } else {
        const updatedAssigned = await saveAssigned.json()
        await getLicenseInfo()
      }
      await fillProjects(setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs)
    }
  
    const handleCheck = (user) => {
      if (assignedUsers.includes(user)) {
        const newAssigned = assignedUsers.filter((assigned) => assigned !== user)
        setAssignedUsers(newAssigned)
      } else {
        setAssignedUsers([...assignedUsers, user])
      }
    }
  
    useEffect(() => {
      getLicenseInfo()
    }, [])
    
    return (
      <div className="distribution-page">
        <div className="license-info">
          {error.length > 0 && <p>{error}</p>}
          <p className="license-info-item">{available} / {total} Licenses Remaining</p>
          <Button text="Save" handler={() => handleSave()} />
        </div>
        {users.map((user, idx) => {
          return (
            <div className="user" >
              <p>{user}</p>
              <input type="checkbox" checked={assignedUsers.includes(user)} onClick={() => handleCheck(user)} />
            </div>
          )
        })}
      </div>
    )
  }

export default DistributeLicenses