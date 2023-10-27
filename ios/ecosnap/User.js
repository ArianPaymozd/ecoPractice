import { useState } from "react";

const User = ({firstName, lastName, org, picture}) => {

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
        </div>

    
    )
}

export default User