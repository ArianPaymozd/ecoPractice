import {
    FaGripVertical, FaBell, FaCog, 
    FaUsers, FaEllipsisV, FaPlusSquare,
    FaLeaf, FaChevronRight, FaPencilAlt,
    FaTrashAlt
  } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { handleDeleteAA, handleDeleteStation, redirect } from '../helpers/projectHandlers';
import Button2 from 'button2';

const Modal = ({ visible, position, onClose, app, idx }) => {
    const {getProjectAAs, getProjectStations, getProjectDocs, projectAAs, projectStations, projectID} = useGlobalState()
    if (!visible) return null;

    const handleDelete = async () => {
      switch (app) {
        case 'ecoscan':
          await handleDeleteAA(idx, false, projectAAs, projectID, getProjectAAs)
          break;
        case 'ecosnap':
          await handleDeleteStation(idx, false, projectStations, projectID, getProjectStations)
          break;
        case 'ecodocs':
          await handleCreateDoc(projectID, props.toggleHandler, getProjectDocs, setSelectedApp)
          break;
      }
    }

    const text = {
      'ecoscan': 'AA',
      'ecosnap': 'Station',
      'ecodocs': 'Doc'
    }
  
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
  
    return (
      <div style={modalStyle}>
        <div className='options-modal-item'>
          <div>Options</div>
          <div><BsFillXSquareFill size={20} onClick={onClose} /></div>
        </div>
        {app === 'ecoscan' && <Button2 small={true} frontColor1="#222222" frontColor2="#292b2e" backColor="#2d2f33" text="Edit Project" customClass="options-modal-item"  />}
        {/* <div className='options-modal-item'>
          <div>Delete {app === 'ecoscan' ? 'AA' : 'Station'}</div>
          <div><FaTrashAlt size={20} onClick={() => app !== 'ecoscan' ? handleDeleteStation(idx, false, projectStations, projectID, getProjectStations) : handleDeleteAA(idx, false, projectAAs, projectID, getProjectAAs)}/></div>
        </div> */
        <Button2 small={true} frontColor1="#222222" frontColor2="#292b2e" backColor="#2d2f33" text={`Delete ${text[app]}`} customClass="options-modal-item" handler={() => handleDelete()} />}
      </div>
    );
};

const SubProject = (props) => {
    const {subProjectName = "", info, date, app, idx, projectName} = props
    const {projectAAs, projectDocs, projectStations, projectID, firstName, lastName} = useGlobalState()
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


    const handleRedirect = async () => {
      switch (app) {
        case 'ecoscan':
          await redirect(`${process.env.REACT_APP_ECOSCAN_FRONT}`, projectID, projectAAs[idx].aaID, projectName)
          break;
        case 'ecosnap':
          await redirect(`${process.env.REACT_APP_ECOSNAP_FRONT}`, projectID, projectStations[idx].stationID, projectName, firstName, lastName)
          break;
        case 'ecodocs':
          await redirect(`${process.env.REACT_APP_ECODOCS_FRONT}`, projectID, projectDocs[idx].docID, projectName)
          break;
      }
    }
    return (
      <div className='col-item-wrapper'>
        <div className='col-item'>
            <div className='col-item-title'>
            <span className='col-item-subProjectName'>{subProjectName}</span>
            <FaEllipsisV 
                size='0.5em' 
                onClick={handleButtonClick}
            />
            <Modal 
                visible={isModalVisible} 
                position={buttonPosition} 
                onClose={handleCloseModal}
                app={app}
                idx={idx}
            />
            </div>
            <div className='col-item-body'>
            <span>{date}</span>
            <span>Riverine</span>
            <span>{info}...</span>
            </div>
            {app === 'ecoscan' && <div className='col-assignee-wrapper'>
                <div className='user-images-wrapper'>
                    {/* image */}
                </div>
                <div>
                    <span className='add-assignees-btn'>+ Add Assignees</span>
                </div>
            </div>}
            
        </div>
        <div className='col-item-open'>
                <span onClick={() => handleRedirect()} className='open-item'>Open {subProjectName} in {app}</span>
                <FaChevronRight />
            </div>
        </div>
    )
}
export default SubProject