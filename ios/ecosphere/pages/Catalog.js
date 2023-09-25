import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useSpring, a, useSprings } from 'react-spring';
import { useGlobalState } from '../Context';
import Button from 'button';
import Omnibar from 'omnibar';
import DeleteIcon from '../assets/deleteIcon.svg';
import AWS from 'aws-sdk';
import AddProject from '../components/AddProject';
import AddProjAssets from '../components/AddProjAssets';
import TextField from 'text-field';
import { falsyAAObject, falsyObject } from '../helpers/falsyObjects';
import { createPredefinedPathsOnAWs } from '../helpers/awsHelpers';
import { createAA, createAAObject, createOrgInvite, createProject, createProjectObject, createStationObject, getProjects } from '../helpers/fetchHelpers';
import { fillProjects, handleCreateAA, handleCreateProject, handleSearch, handleSendInvite } from '../helpers/catalogHelpers';
import {
  FaGripVertical, FaBell, FaCog, 
  FaUsers, FaEllipsisV, FaPlusSquare,
  FaLeaf, FaChevronRight, FaPencilAlt,
  FaTrashAlt, FaRegStar, FaSearch,
  FaChevronDown,
  FaStar
} from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import EAAnimation from '../animations/EAAnimation';
import SubProject from '../components/SubProject';
import { redirect } from '../helpers/projectHandlers';
import eaLogo from '../assets/Eco-logo-short2.png';
import User from '../components/User';
import QuantityPage from '../components/LicenseQuantity';
import DistributeLicenses from '../components/DistributeLicenses';
import Project from '../components/Project';
import Button2 from 'button2';
import { About, PrivacyPolicy, TOS } from '../components/TextBlocks';
import Disabled from '../components/Disabled';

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
    getProjectDocs
  } = useGlobalState();
  const [setting, setSetting] = useState(-1)
  const [secondaryNavSelectionState, setSecondaryNavSelectionState] = useState("")
  const [secondaryNavHoverState, setSecondaryNavHoverState] = useState(-1)
  const [recipientEmail, setRecipientEmail] = useState("")
  const [search, setSearch] = useState("")
  const [showInvite, setShowInvite] = useState(false)
  const [showQuantity, setShowQuantity] = useState(false)
  const [showLicenses, setShowLicenses] = useState(false)
  const [showDistribute, setShowDistribute] = useState(false)
  const [showAACreatePage, setShowAACreatePage] = useState(false)
  const [subProjectFilter, setSubProjectFilter] = useState(false)
  const [omnibarSelectionState, setOmnibarSelectionState] = useState('projects');
  const [omnibarHoverState, setOmnibarHoverState] = useState(null);
  const [showAddAssetState, setShowAddAssetState] = useState(null);
  const [total, setTotal] = useState(0)
  const [available, setAvailable] = useState(0)
  const [secondaryFade, secondaryFadeApi] =  useSpring(() => ({
    opacity: 1
  }))
  const [mainFade, mainFadeApi] =  useSpring(() => ({
    opacity: 1
  }))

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
  }


  useEffect(() => {
    fillProjects(setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs)
    getLicenseInfo()
  }, []);



  const handleOmnibarSelection = (selection) => {
    secondaryFadeApi.start({
      to: async (next, cancel) => {
        await next({ opacity: 0 })
        setSecondaryNavSelectionState("")
        setOmnibarSelectionState(selection)
        await next({ opacity: 1 })
      },
    })
  }

const Delete = (
<div className="">
  <input  className="reset-password-input" type="password" placeHolder="Confirm Password" />
  <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="Delete" customClass="submit-password" />
  <p>{}</p>
</div>
)

const General = (
<div className="general-settings">
  <span><h2>Reset Password</h2></span>
  <input className="login-password-input" type="password" placeHolder="New Password" />
  <input className="login-password-input" type="password" placeHolder="Confirm Password" />
  <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="Submit" customClass="add-col-item" />
  <p>{}</p>
  {/* {Delete} */}
</div>
)


const questions = ["Why"]

const answers = ["I don't know"]

const textColor = (i) => {
  if (secondaryNavHoverState === i && secondaryNavSelectionState === i) return "white"
  if (secondaryNavHoverState === i) return "blue"
  if (secondaryNavSelectionState === i) return "white"
  return "pink"
}

const [secondaryNavStyles, api] = useSprings(7, i => ({
  color: textColor(i),
}), [secondaryNavSelectionState, secondaryNavHoverState])

const handleClick = (i) => {
setSecondaryNavSelectionState(i)
}


const handleMouseEnter = (i) => {
setSecondaryNavHoverState(i)
}


const handleMouseLeave = () => {
setSecondaryNavHoverState(-1)
}


  const handleSearch = (searchString) => {
    setSearch(searchString)
    const newFiltered = projects.filter(project => project.projectName && project.projectName.startsWith(searchString))
    setFiltered(newFiltered)
  }

  const handleCreate = (name) => {
    handleCreateProject(name, setShowCreatePage, setProjects, setFiltered, setProjectID, orgCode)
  }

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


  const SettingListItem = ({idx, setting, selected, projectHandler = () => {}}) => {
    const [styles, api] = useSpring(() => ({
      color: !selected ? "#707070" : "white"
    }))
    
    const handleSelectSetting = () => {
      mainFadeApi.start({
        to: async (next, cancel) => {
          await next({ opacity: 0 })
          setSecondaryNavSelectionState(setting)
          projectHandler()
          await next({ opacity: 1 })
        },
      })
    }

    const handleMouseEnter = () => {
      api.start({
        color: selected ? "white" : "#b6b6b6"
      })
    }

    const handleMouseLeave = () => {
      api.start({
        color: !selected ? "#707070" : "white"
      })
    }
    return (
      <a.div style={styles} onMouseEnter={() => handleMouseEnter()} onMouseLeave={() => handleMouseLeave()} className="secondary-nav-item" onClick={() => {handleSelectSetting()}}>{setting}</a.div>
    )
  }

  const settings = [
    "General",
    "Terms of Service",
    "Privacy Policy",
    "Help/Feedback",
    "About"
  ]

  const disabled = [
    "Transfer Requests",
    "Org Invites",
    "Leave Org",
    total <= 0 ? "Distribute Licenses" : null
  ]

  const ownerSettings = ["Licenses"]

  const orgSettings = [
    "Transfer Requests",
    "Org Invites",
    "Leave Org"
  ]

  const adminSettings = [
    "Distribute Licenses"
  ]

  const renderSettings = settings.map((setting, idx) => {
    if (disabled.includes(setting) ) return (
      <Disabled>
        <SettingListItem selected={setting === secondaryNavSelectionState} idx={idx} setting={setting} />
      </Disabled>
    )
    return (
      <SettingListItem selected={setting === secondaryNavSelectionState} idx={idx} setting={setting} />
    )
  })


  const renderOrgSettings = [...ownerSettings, ...orgSettings, ...adminSettings].map((setting, idx) => {
    if (localStorage.getItem("role") > 0 && ownerSettings.includes(setting)) return
    if (license & localStorage.getItem("role") > 1 && adminSettings.includes(setting)) return
    if (disabled.includes(setting)) return (
      <Disabled>
        <SettingListItem selected={setting === secondaryNavSelectionState} idx={idx} setting={setting} />
      </Disabled>
    )
    return (
      <SettingListItem selected={setting === secondaryNavSelectionState} idx={idx} setting={setting} />
    )
  })

  const renderSubSetting = () => {
    switch (secondaryNavSelectionState) {
        case "General": 
            return General
        case "Terms of Service": 
            return TOS
        case "Privacy Policy":
            return PrivacyPolicy
        case "About":
            return About
        case "Help/Feedback":
          return <div className='coming-soon'><span><i>Coming Soon</i></span></div>
        default: 
            return null
    }
  }


  const renderOrgSetting = () => {
    switch (secondaryNavSelectionState) {
        case "Licenses": 
            return ownerSettingsPage
        case "Transfer Requests": 
            return null
        case "Org Invites":
            return null
        case "Distribute Licenses":
            return <DistributeLicenses />
        default: 
            return null
    }
  }

  const renderProjects = filtered.map((project, idx) => {
    if (project.favorite) return
    return <SettingListItem selected={project.projectID === projectID} idx={idx} setting={project.projectName} projectHandler={() => handleSelectedProject(project.projectID, idx)} />
  });


  const renderFavoriteProjects = filtered.map((project, idx) => {
    if (!project.favorite) return
    return <SettingListItem selected={project.projectID === projectID} idx={idx} setting={project.projectName} projectHandler={() => handleSelectedProject(project.projectID, idx)} />
  });

  const renderProjectAAs = filteredAAs.map((aa, idx) => {
    return (
        <SubProject idx={idx} subProjectName={aa.aaName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={aa.confinedState ? "Confined" : "Non-Confined"} date={aa.date} app="ecoscan"/>
    )
  })


  const renderProjectDocs = filteredDocs.map((doc, idx) => {
    return (
        <SubProject idx={idx} subProjectName={doc.docName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={""} date={""} app="ecodocs"/>
    )
  })



  const renderProjectStations = filteredStations.map((station, idx) => {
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

    return (
        <SubProject idx={idx} subProjectName={station.stationName} projectName={projects.filter(project => project.projectID === projectID)[0].projectName} info={`(${station.coordinates.length ? station.coordinates[0] : ''}), (${station.coordinates.length ? station.coordinates[1] : ''})`} date={displayDate} app="ecosnap"/>
    )
  })

  const invitePage = (
    <div className="org-invite-page">
      <TextField customClass="org-invite-text" string={recipientEmail} stringHandler={setRecipientEmail} placeholder="Recipient Email" />
      <Button customClass="org-invite-submit" text="Send Invite" handler={() => handleSendInvite(recipientEmail, orgCode)} />
    </div>
  )

  const handleNewProject = () => {
    setSelectedApp('ecosphere')
    setShowCreatePage(true)
  }

  const handleNewAA = () => {
    setSelectedApp('ecoscan')
    setShowCreatePage(true)
  }
  const renderSecondaryNav = () => {
    switch (omnibarSelectionState) {
      case 'projects':
        return 
        break;
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    window.location = process.env.REACT_APP_ECOSPHERE_SERVER
  }

  const handleSubProjectSearch = (search) => {
    const stations = projectStations.filter(station => station.stationName.startsWith(search))
    const aas = projectAAs.filter(aa => aa.aaName.startsWith(search))
    setFilteredAAs(aas)
    setFilteredStations(stations)
  }


  const handleCheckout = async () => {
    const linkData = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/stripe/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            customerID: JSON.parse(localStorage.getItem('customerID'))
        })
    })
    const link = await linkData.json()
    window.location = link
}

const handlePortal = async () => {
  const linkData = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/stripe/create-portal-session`, {
      method: 'POST',
      headers: {
        'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
          customerID: JSON.parse(localStorage.getItem('customerID'))
      })
  })
  const link = await linkData.json()
  window.location = link
}


const handleFavoriteProject = async (status) => {
  await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/project/favorite`, {
    method: 'POST',
    headers: {
      'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projectID: projectID,
      status: status
    })
  })
  await fillProjects(setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs, false)
}

  const ownerSettingsPage = total > 0 ? [
    <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="Manage your billing information" customClass="add-col-item" handler={() => handlePortal()} />,
    <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="Subscription Quantity" customClass="add-col-item" handler={() => setShowQuantity(true)} />,
  ] : [
    <section>
        <div className="product">
          {/* <Logo /> */}
          <div className="description">
            <h3>Pricing</h3>
            <h5>Tier 1 (1 License): $49.95 / month</h5>
            <h5>Tier 2 (2-5 Licenses): $59.95 / month</h5>
            <h5>Tier 3 ({'>5'} Licenses): $89.95 / month</h5>
          </div>
        </div>
        <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text={orgs.filter(org => org.orgCode === orgCode)[0].trial === true ? "Use Your Trial" : "Checkout" } customClass="add-col-item" handler={() => handleCheckout()} />
    </section>
  ]

  return (
    <div className='grid'>
      <div className='catalog-omnibar-nav'>
        <img src={eaLogo} alt='EA Logo' className='ea-logo' />
        {/* <EAAnimation customClass="ea-logo" /> */}
        <div className='omnibar-list'>
          <div
            className='omnibar-item'
            onClick={() => handleOmnibarSelection('projects')}
            onMouseEnter={() => setOmnibarHoverState('projects')}
            onMouseLeave={() => setOmnibarHoverState(null)}
          >
            <div className='pill-wrapper'>
              <span
                className={`pill ${
                  omnibarSelectionState === 'projects'
                    ? 'pill-selection'
                    : omnibarHoverState === 'projects'
                    ? 'pill-hover'
                    : ''
                }`}
              >
                &nbsp;
              </span>
            </div>
            <FaGripVertical 
              className={omnibarSelectionState === 'projects' ? 'omnibar-selected' : ''}
              color={omnibarSelectionState === 'projects' ? 'white' : '#37393d'}
              style={{ transition: 'color 0.5s ease' }}
              size={32} 
            />
          </div>
          <div 
            className='omnibar-item'
            onClick={() => handleOmnibarSelection('organization')}
            onMouseEnter={() => setOmnibarHoverState('organization')}
            onMouseLeave={() => setOmnibarHoverState(null)}
          >
            <div className='pill-wrapper'>
              <span
                className={`pill ${
                  omnibarSelectionState === 'organization'
                    ? 'pill-selection'
                    : omnibarHoverState === 'organization'
                    ? 'pill-hover'
                    : ''
                }`}
              >
                &nbsp;
              </span>
            </div>
            <FaUsers
              className={omnibarSelectionState === 'organization' ? 'omnibar-selected' : ''}
              color={omnibarSelectionState === 'organization' ? 'white' : '#37393d'}
              style={{ transition: 'color 0.5s ease' }}
              size={32} 
            />
          </div>
          <div
            className='omnibar-item'
            onClick={() => handleOmnibarSelection('alerts')}
            onMouseEnter={() => setOmnibarHoverState('alerts')}
            onMouseLeave={() => setOmnibarHoverState(null)}
          >
            <div className='pill-wrapper'>
              <span
                className={`pill ${
                  omnibarSelectionState === 'alerts'
                    ? 'pill-selection'
                    : omnibarHoverState === 'alerts'
                    ? 'pill-hover'
                    : ''
                }`}
              >
                &nbsp;
              </span>
            </div>
            <FaBell 
              className={omnibarSelectionState === 'alerts' ? 'omnibar-selected' : ''}
              color={omnibarSelectionState === 'alerts' ? 'white' : '#37393d'}
              style={{ transition: 'color 0.5s ease' }}
              size={32} 
            />
          </div>
          <div 
            className='omnibar-item'
            onClick={() => handleOmnibarSelection('settings')}
            onMouseEnter={() => setOmnibarHoverState('settings')}
            onMouseLeave={() => setOmnibarHoverState(null)}
          >
            <div className='pill-wrapper'>
              <span
                className={`pill ${
                  omnibarSelectionState === 'settings'
                    ? 'pill-selection'
                    : omnibarHoverState === 'settings'
                    ? 'pill-hover'
                    : ''
                }`}
              >
                &nbsp;
              </span>
            </div>
            <FaCog 
              className={omnibarSelectionState === 'settings' ? 'omnibar-selected' : ''}
              color={omnibarSelectionState === 'settings' ? 'white' : '#37393d'}
              style={{ transition: 'color 0.5s ease' }}
              size={32} 
            />
          </div>
        </div>
      </div>
      <div className='catalog-user-wrapper'>
        <User org={orgs.filter(org => org.orgCode === orgCode)[0].orgName} firstName={firstName} lastName={lastName} />
      </div>
      <div className='catalog-util-nav'>
        <a.div className='catalog-util-nav' style={secondaryFade}>
            {
              omnibarSelectionState === "projects" && 
              <>
                <div className='search-projects-wrapper'>
                  <FaSearch size={15} color={'#707070'}/>
                  <input 
                    className='search-projects-input'
                    type='text' 
                    value={search} 
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder=' Search...'
                  />
                </div>
                <div className='nav-bar-dropdown'>
                  <FaChevronDown size={8} color={'#707070'}/>
                  <span>FAVORITES</span>
                </div>
                <div className="nav-bar-list">
                  {renderFavoriteProjects}
                </div>
                <div className='nav-bar-dropdown'>
                  <FaChevronDown size={8} color={'#707070'}/>
                  <span>ALL PROJECTS</span>
                </div>
                {showCreatePage && <AddProject createHandler={handleCreate} closeHandler={setShowCreatePage} />}
                <div className="nav-bar-list">
                  {renderProjects}
                </div>
                <div className='new-project-btn'>
                  <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="+ New Project" customClass="add-col-item" handler={() => handleNewProject()} />
                  {/* <div className='add-col-item' onClick={() => handleNewProject()}>
                    <span>+ New Project</span>
                  </div> */}
                </div>
              </>
            }
            {omnibarSelectionState === "settings" && <div className="nav-bar-list">
              {renderSettings}
            </div>}
            {omnibarSelectionState === "organization" && <div className="nav-bar-list">
              {renderOrgSettings}
            </div>}
            {omnibarSelectionState === "settings" && <div className='new-project-btn'>
              <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="Logout" customClass="add-col-item logout-button" handler={() => handleLogout()} />
            </div>}
          </a.div>
      </div>
      <div className='catalog-heading-wrapper'>
        <div className='catalog-heading-title'>
          <div>
            {omnibarSelectionState.charAt(0).toUpperCase() + omnibarSelectionState.slice(1).toLowerCase()}
            {/* {omnibarSelectionState === 'projects' && <FaPlusSquare onClick={() => {handleNewProject()}} />} */}
          </div>
          <div>
            <div className="omnibar-conditional-render">
              {omnibarSelectionState === "projects" && projects.length ? projects.filter(project => project.projectID === projectID)[0].projectName : null}
              {omnibarSelectionState !== "projects" ? secondaryNavSelectionState : null}
            </div>
          </div>
        </div>
        <div className='project-util-items'>
          {omnibarSelectionState === "projects" && projects.length ? <><FaSearch onClick={() => setSubProjectFilter(prev =>!prev )}/>
          {subProjectFilter && <input className='search-projects-input' placeholder='Search Assets...' type="text" onChange={(e) => handleSubProjectSearch(e.target.value)} />}
          {projects.filter(project => project.projectID === projectID).length && projects.filter(project => project.projectID === projectID)[0].favorite ? <FaStar onClick={() => handleFavoriteProject(false)}/> : <FaRegStar onClick={() => handleFavoriteProject(true)} />}
          <Project projectID={projectID} projectName={""} showProjectName={false} /></> : null}
        </div>
      </div>
      <div className='catalog-main-wrapper'>
      <a.div className='catalog-main-wrapper' style={{...mainFade, height: '100%', width: '100%', zIndex: 100, position: 'relative'}}>
        <div className='app-container'>
          {omnibarSelectionState === 'alerts' && <div className='coming-soon'>
            <span><i>Coming Soon</i></span>
          </div>}
          {omnibarSelectionState === "projects" && <><div className='app-column'>
            <div className='app-id-wrapper'>
              <FaLeaf color='#43c0c6' />
              <div className='app-title'>ecoScan</div>
              <FaEllipsisV />
            </div>
            {/* <div className='add-col-item' onClick={() => setShowAddAssetState('ecoscan')}>
              <FaPlusSquare/>
            </div> */}

            {
            license ? <>
              <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text={<FaPlusSquare/>} customClass="add-col-item" handler={() => setShowAddAssetState('ecoscan')} />
              <div className='col-item-container'>
                <AddProjAssets 
                  app='ecoscan'
                  display={
                    showAddAssetState === 'ecoscan' 
                    ? 'block'
                    : 'none'
                  }
                  toggleHandler={setShowAddAssetState}

                />
                {renderProjectAAs}
              </div>
            </>
            : <>
              {
                available > 0 ? <div className='app-coming-soon'>
                  <p>Please assign your license for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Distribute Licenses")}} />
                </div>
                : <>
                {orgs.filter(org => org.orgCode === orgCode)[0].trial == true 
                ?<div className='app-coming-soon'>
                  <p>Please use your trial for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Licenses")}} />
                </div>
                :<div className='app-coming-soon'>
                  <p>Please buy your license for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Licenses")}} />
                </div>
                }
                </>
              }
            </>
            }
          </div>
          <div className='app-column'>
            <div className='app-id-wrapper'>
              <FaLeaf color='#f58d1e'/>
              <div className='app-title'>ecoSnap</div>
              <FaEllipsisV />
            </div>
            {/* <div className='add-col-item' onClick={() => setShowAddAssetState('ecosnap')}>
              <FaPlusSquare onClick={() => redirect(`${process.env.REACT_APP_ECOSNAP_FRONT}`, projectID)} />
              <FaPlusSquare/>
            </div> */}
            {
            license ? <>
              <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text={<FaPlusSquare/>} customClass="add-col-item" handler={() => setShowAddAssetState('ecosnap')} />
              <div className='col-item-container'>
                <AddProjAssets 
                  app='ecosnap'
                  display={
                    showAddAssetState === 'ecosnap' 
                    ? 'block'
                    : 'none'
                  } 
                  toggleHandler={setShowAddAssetState}
                />
                {renderProjectStations}
              </div>
            </>
            : <>
              {
                available > 0 ? <div className='app-coming-soon'>
                  <p>Please assign your license for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Distribute Licenses")}} />
                </div>
                : <>
                {orgs.filter(org => org.orgCode === orgCode)[0].trial == true 
                ?<div className='app-coming-soon'>
                  <p>Please use your trial for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Licenses")}} />
                </div>
                :<div className='app-coming-soon'>
                  <p>Please buy your license for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Licenses")}} />
                </div>
                }
                </>
              }
            </>
            }
            {/* <div className='app-coming-soon'>
              <span><h3><i>Coming Soon</i></h3></span>
              <span><i>Closed Beta Testing</i></span>
            </div> */}

          </div>
          <div className='app-column'>
            <div className='app-id-wrapper'>
              <FaLeaf color='#f58d1e'/>
              <div className='app-title'>ecoDocs</div>
              <FaEllipsisV />
            </div>
            {
            license ? <>
              <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text={<FaPlusSquare/>} customClass="add-col-item" handler={() => setShowAddAssetState('ecodocs')} />
              <div className='col-item-container'>
                <AddProjAssets 
                  app='ecodocs'
                  display={
                    showAddAssetState === 'ecodocs' 
                    ? 'block'
                    : 'none'
                  } 
                  toggleHandler={setShowAddAssetState}
                />
                {renderProjectDocs}
              </div>
            </>
            : <>
              {
                available > 0 ? <div className='app-coming-soon'>
                  <p>Please assign your license for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Distribute Licenses")}} />
                </div>
                : <>
                {orgs.filter(org => org.orgCode === orgCode)[0].trial == true 
                ?<div className='app-coming-soon'>
                  <p>Please use your trial for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Licenses")}} />
                </div>
                :<div className='app-coming-soon'>
                  <p>Please buy your license for {orgs.filter(org => org.orgCode === orgCode)[0].orgName}</p>
                  <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Licenses" customClass="license-button add-col-item" handler={() => {setOmnibarSelectionState("organization"); setSecondaryNavSelectionState("Licenses")}} />
                </div>
                }
                </>
              }
            </>
            }
            {/* <div className='app-coming-soon'>
              <span><h3><i>Coming Soon</i></h3></span>
              <span><i>Closed Beta Testing</i></span>
            </div> */}

          </div></>}
          {omnibarSelectionState === "settings" && renderSubSetting()}
          {omnibarSelectionState === "organization" && <div className="org">
            {showQuantity && <QuantityPage />}
            {renderOrgSetting()}
            </div>}
        </div>
      </a.div>
      </div>
    </div>
  );
};

export default Catalog;
