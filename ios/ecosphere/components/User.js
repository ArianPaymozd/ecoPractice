// import { useGlobalState } from "../Context";
// import { FaEllipsisV } from 'react-icons/fa';
// import { BsFillXSquareFill } from 'react-icons/bs';
// import { useState } from "react";
// import { fillProjects } from "../helpers/catalogHelpers";

import { Image, Text, View, StyleSheet } from 'react-native';
import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';

// const Modal = ({ visible, position, onClose }) => {
//     const {orgs, setOrgCode, setProjects, setProjectID, setFiltered, getProjectAAs, getProjectStations, getProjectDocs, userEmail, setOrgs, setLicense} = useGlobalState()
//     if (!visible) return null;

//     const modalStyle = {
//       display: 'flex',
//       flexDirection: 'column',
//       position: 'absolute',
//       top: position.top,
//       right: position.right + 10,
//       height: '5em',
//       width: '5em',
//       backgroundColor: '#37393d',
//       borderRadius: '6px',
//       padding: '10px',
//       boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)'
//     };
//     const handleSelectedProject = async (projectID) => {
//       await getProjectAAs(projectID)
//       await getProjectStations(projectID)
//       await getProjectDocs(projectID)
//     }
//     const handleClick = async (orgCode) => {
//         await fillProjects(setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs)
//         setOrgCode(orgCode)
//     }

//     return (
//       <div style={modalStyle}>
//       <div className='options-modal-item'>
//         <div>Close</div>
//         <div><BsFillXSquareFill size={20} onClick={onClose} /></div>
//       </div>
//         {orgs.map((org, idx) => {
//             return (
//                 <div className='options-modal-item'>
//                     <div onClick={() => handleClick(org.orgCode)}>{org.orgName}</div>
//                 </div>
//             )
//         })}
//       </div>
//     );
// };

const User = () => {
  const { orgs, orgCode } = useGlobalState();
  const { userEmail, firstName, lastName, profilePicture } = useUniversalState();
  // const [isModalVisible, setIsModalVisible] = useState(false);
  // const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });

  // const handleCloseModal = () => {
  //     setIsModalVisible(false);
  //   };
  // const handleButtonClick = (event) => {
  //     const buttonRect = event.target.getBoundingClientRect();
  //     setButtonPosition({ top: buttonRect.top, right: window.innerWidth - buttonRect.right });
  //     setIsModalVisible(!isModalVisible);
  //   };
  return (
    <View
      style={{
        ...styles.profileBox,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View>
        <Text numberOfLines={1} style={{ ...styles.nameStyle, maxWidth: 170 }}>
          {firstName} {lastName}
        </Text>
        <Text numberOfLines={1} style={{ ...styles.emailStyle, marginTop: 21, maxWidth: 170 }}>
          {userEmail}
        </Text>
        <Text numberOfLines={1} style={{ ...styles.organizationStyle, marginTop: 4, maxWidth: 170 }}>
          {orgs.filter((org) => org.orgCode === orgCode)[0].orgName}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          width: 114,
          height: 114,
          postion: 'relative',
        }}
      >
        {profilePicture.length ?
          <Image source={{ uri: profilePicture }} style={{ width: 114, height: 114, borderRadius: 9999 }} />
        : <View
            style={{
              backgroundColor: '#3f3f3f',
              borderRadius: 9999,
              width: 114,
              height: 114,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: 40 }}>
              {firstName.charAt(0).toUpperCase()}
              {lastName.charAt(0).toUpperCase()}
            </Text>
          </View>
        }
      </View>
      {/* <FaEllipsisV 
                size='0.5em' 
                onClick={handleButtonClick}
            />
            <Modal 
                visible={isModalVisible} 
                position={buttonPosition} 
                onClose={handleCloseModal}
            /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  profileBox: {
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },

  nameStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 22,
    color: '#f1f1f1',
  },

  organizationStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    color: '#f1f1f1',
  },

  emailStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 12,
    color: '#cccccc',
  },
});

export default User;
