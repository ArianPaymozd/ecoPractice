import { useGlobalState } from "../Context";
import { FaEllipsisV } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useState } from "react";
import { fillProjects } from "../helpers/catalogHelpers";

const Modal = ({ visible, position, onClose }) => {
    const {orgs, setOrgCode, setProjects, setProjectID, setFiltered, getProjectAAs, getProjectStations, getProjectDocs, userEmail, setOrgs, setLicense} = useGlobalState()
    if (!visible) return null;
  
    const modalStyle = {
      display: 'flex',
      flexDirection: 'column',
      position: 'absolute',
      top: position.top,
      right: position.right + 10,
      height: '5em',
      width: '5em',
      backgroundColor: '#37393d',
      borderRadius: '6px',
      padding: '10px',
      boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)'
    };
    const handleSelectedProject = async (projectID) => {
      await getProjectAAs(projectID)
      await getProjectStations(projectID)
      await getProjectDocs(projectID)
    }
    const handleClick = async (orgCode) => {
        await fillProjects(setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs)
        setOrgCode(orgCode)
    }
  
    return (
      <div style={modalStyle}>
      <div className='options-modal-item'>
        <div>Close</div>
        <div><BsFillXSquareFill size={20} onClick={onClose} /></div>
      </div>
        {orgs.map((org, idx) => {
            return (
                <div className='options-modal-item'>
                    <div onClick={() => handleClick(org.orgCode)}>{org.orgName}</div>
                </div>
            )
        })}
      </div>
    );
};

const User = ({firstName, lastName, org, picture}) => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });

    const handleCloseModal = () => {
        setIsModalVisible(false);
      };
    const handleButtonClick = (event) => {
        const buttonRect = event.target.getBoundingClientRect();
        setButtonPosition({ top: buttonRect.top, right: window.innerWidth - buttonRect.right });
        setIsModalVisible(!isModalVisible);
      };
    return (
        <div className="user-modal">
            {
                picture === undefined 
                ? <div className="default-user-image"><p>{firstName.charAt(0).toUpperCase()}{lastName.charAt(0).toUpperCase()}</p></div> 
                : <img className="user-image" src={picture} />
            }
            <div className="user-name-wrapper">
              <div className="user-name">{firstName} {lastName}</div>
              <div className="user-org-name">{org}</div>
            </div>
            <FaEllipsisV 
                size='0.5em' 
                onClick={handleButtonClick}
            />
            <Modal 
                visible={isModalVisible} 
                position={buttonPosition} 
                onClose={handleCloseModal}
            />
        </div>

    
    )
}


export default User