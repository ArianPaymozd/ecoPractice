import React, { useState, useRef } from 'react'
import Button from 'button'
import { useGlobalState } from '../Context'
import { BsFillXSquareFill } from 'react-icons/bs';
import Button2 from 'button2';
// import '../pages/Catalog'

const AddProject = (props) => {
    const {selectedApp} = useGlobalState()
    const {createHandler, closeHandler} = props
    const [newProjectName, setNewProjectName] = useState('')
    const newProjectNameRef = useRef(null)
    newProjectNameRef.current = newProjectName
    return (
        <div className="project-naming-page">
          <div className="project-naming-container">
            <input
              onChange={(e) => setNewProjectName(e.target.value)}
              type="text"
              maxLength="250"
              className="create-project-text-field"
              id="outlined-basic"
              placeholder={selectedApp === "ecosphere" ? "Enter Project Name:" : "AA Name"}
              required
            />
            <BsFillXSquareFill onClick={() => closeHandler(false)}/>
          </div> 
          {
            newProjectName.length > 0 && 
            // <div
            //   className="project-naming-submit"
            //   onClick={() => createHandler(newProjectNameRef.current)}
            // >
            //   <span>Submit</span>
            // </div>

            <Button2 frontColor1="#37393d" frontColor2="#292b2e" backColor="#2d2f33" text="Submit" customClass="project-naming-submit" handler={() => createHandler(newProjectNameRef.current) } />
          }
        </div>
    )
}

export default AddProject