import {
    FaGripVertical, FaBell, FaCog, 
    FaUsers, FaEllipsisV, FaPlusSquare,
    FaLeaf, FaChevronRight, FaPencilAlt,
    FaTrashAlt
  } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { handleDeleteAA, handleDeleteProject, handleDeleteStation, redirect } from '../helpers/projectHandlers';
import Button2 from 'button2';

const Modal = ({ visible, position, onClose, projectID }) => {
    const {setFiltered, orgCode, projectAAs, projectStations, setProjects, setProjectID, getProjectAAs, getProjectStations, getProjectDocs} = useGlobalState()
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
    setProjectID(projectID)
    await getProjectAAs(projectID)
    await getProjectStations(projectID)
    await getProjectDocs(projectID)
  }
  
    return (
      <div style={modalStyle}>
        <div className='options-modal-item'>
          <div>Close</div>
          <div><BsFillXSquareFill size={20} onClick={onClose} /></div>
        </div>
        {/* {<div className='options-modal-item'>
          <div>Edit Project</div>
          <div><FaPencilAlt size={20}/></div>
        </div>} */
        
        <Button2 small={true} frontColor1="#222222" frontColor2="#292b2e" backColor="#2d2f33" text="Edit Project" customClass="options-modal-item"  />}
        {/* <div className='options-modal-item'>
          <div>Delete Project</div>
          <div><FaTrashAlt size={20} onClick={() => handleDeleteProject(projectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject)}/></div>
        </div> */}
        <Button2 small={true} frontColor1="#222222" frontColor2="#292b2e" backColor="#2d2f33" text="Delete Project" customClass="options-modal-item" handler={() => handleDeleteProject(projectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject)} />
        
      </div>
    );
};

const Project = ({projectName, projectID, showProjectName = true}) => {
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
        <div className={showProjectName ? 'nav-list-item' : 'edit-project-modal'}>
            {showProjectName && projectName}
            <FaEllipsisV 
              onClick={handleButtonClick}
            />
            <Modal 
                visible={isModalVisible} 
                position={buttonPosition} 
                onClose={handleCloseModal}
                projectID={projectID}
            />
        </div>
    )
}

export default Project