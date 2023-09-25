import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useGlobalState } from '../Context';
import { handleCreateAA, handleCreateDoc, handleCreateStation } from '../helpers/catalogHelpers';

const AddProjAssets = (props) => {
  const [name, setName] = useState("")
  const {app} = props
  const {projectID, getProjectStations, getProjectDocs, getProjectAAs, setSelectedApp, projects} = useGlobalState()

  const handleCreate = async () => {
    switch (app) {
      case 'ecoscan':
        await handleCreateAA(name, projectID, props.toggleHandler, getProjectAAs, setSelectedApp)
        break;
      case 'ecosnap':
        await handleCreateStation(name, projectID, props.toggleHandler, getProjectStations, setSelectedApp, projects.filter(project => project.projectID === projectID)[0].projectName)
        break;
      case 'ecodocs':
        await handleCreateDoc(name, projectID, props.toggleHandler, getProjectDocs, setSelectedApp)
        break;
    }
  }
  return (
      <div 
        className='col-item-wrapper' 
        style={{display: props.display}}
      >
        <div className='add-asset-wrapper'>
          <div className='col-item'>
            <div className='col-item-title'>
              {/* <span className='col-item-aaName'>AA1</span> */}
              <input placeholder={`Add ${app === 'ecoscan' ? 'AA' : 'Station'}`} value={name} onChange={(e) => setName(e.target.value)} />
              <BsFillXSquareFill size={20} onClick={() => props.toggleHandler(null)}/>
            </div>
          </div>
          <div className='col-item-open'>
            <span className='open-item' onClick={() => handleCreate()}>Save asset for {app}</span>
            <FaPlus size={20} />
          </div>
        </div>
      </div>
  );
};

export default AddProjAssets;