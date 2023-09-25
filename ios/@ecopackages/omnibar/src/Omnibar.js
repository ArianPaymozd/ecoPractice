import React, { useState } from 'react';
import { a, useSpring } from 'react-spring';
import Button from "button"
import Trail from './Trail';
import Menu from './menu.svg';
import X from './x.svg';
import back from './back.svg';
import './Omnibar.css'
import CircleButton from 'circle-button';
import Stripe from './Stripe';

const Omnibar = (props) => {
    const {home, save, pdfExport, userEmail, catalog = false, backgroundColor = '#43C0C5', customBurger = [], ecosphere} = props
    const [open, setOpen] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [changedMessage, setChangedMessage] = useState("")
    const [settingsOpen, setSettingsOpen] = useState(false)
    const [subSetting, setSubSetting] = useState(-1)
    const [x, setX] = useState(false)
    const [menuIcon, animateMenuIcon] = useSpring(() => ({
      config: { clamp: true, mass: 1, tension: 1500, friction: 100 },
      transform: 'scale(1.1, 1)',
      height: '1.5em',
      width: '1.5em',
      marginLeft: '.5em',
    }));
    const settingsStyle = useSpring({
        transformOrigin: "left",
        position: "fixed",
        top: "0em",
        left: "0em",
        width: window.innerWidth > 1000 ? `${window.innerWidth * .4}px` : `${window.innerWidth}px`,
        transform: settingsOpen ? 'scale(1, 1)' : 'scale(0, 1)',
        opacity: settingsOpen ? 1 : 0,
        height: "100vh",
        backgroundColor: "white",
        zIndex: 20
    })

    const subSettingStyle = useSpring({
        transformOrigin: "left",
        position: "fixed",
        top: "0em",
        left: "0em",
        width: window.innerWidth > 1000 ? `${window.innerWidth * .4}px` : `${window.innerWidth}px`,
        transform: subSetting > -1 ? 'scale(1, 1)' : 'scale(0, 1)',
        opacity: subSetting > -1 ? 1 : 0,
        height: "100vh",
        backgroundColor: "white",
        zIndex: 25
    })

    const handleUpdatePassword = async () => {
      if (newPassword === confirmPassword) {
        const changed = await fetch(`${ecosphere}/api/user/password`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userEmail: userEmail,
            newPassword: newPassword
          }),
        })

        const changedMessage = await changed.json()
        setChangedMessage(changedMessage.message)
      } else {
        setChangedMessage("Passwords Do Not Match")
      }
      setConfirmPassword("")
      setNewPassword("")
    }

    const handleDeleteUser = async () => {
      const tokenString = localStorage.getItem('token');
      const userToken = JSON.parse(tokenString);
        const changed = await fetch(`${ecosphere}/api/user/delete`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userEmail: userEmail,
            password: confirmPassword,
            authToken: userToken
          }),
        })
        if (changed.ok) {
          setConfirmPassword("")
          setNewPassword("")
          localStorage.clear()
          window.location.reload(true)
        } else {
          const changedMessage = await changed.json()
          setChangedMessage(changedMessage.message)
        }
    }

    const handleBack = () => {
      setChangedMessage("")
      setConfirmPassword("")
      setNewPassword("")
      setSubSetting(-1)
    }

    const TOS = (
        <div className="TOS">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nec arcu vitae turpis finibus luctus ut vitae nisl. Aliquam vulputate urna id diam placerat imperdiet nec vitae ligula. Nullam mollis est sed augue mattis scelerisque. Sed sodales venenatis efficitur. Quisque orci turpis, luctus sed nulla sed, condimentum interdum urna. Donec hendrerit sed nunc in tempus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Cras pharetra interdum erat. Phasellus tortor urna, faucibus sed lacus eu, hendrerit dapibus quam. Integer id justo quis nisl aliquet bibendum at eget lectus.

Phasellus a lorem at nunc luctus facilisis id et risus. Nunc non sapien eget felis gravida tempor. Phasellus aliquam libero non orci porttitor sollicitudin. Vivamus consectetur metus eget ipsum sodales, eget vehicula lacus feugiat. Curabitur orci nulla, pharetra vitae nisi a, vehicula feugiat purus. Aliquam sodales laoreet sapien et egestas. Nam tincidunt est lorem, vitae porttitor sem tempus ut. Vivamus facilisis, metus sed gravida ultrices, nulla enim maximus odio, id consectetur ante urna et mi. Nulla porta felis vitae turpis fringilla aliquam. Pellentesque elementum nulla et purus egestas convallis.

Cras sagittis, leo non blandit vehicula, diam eros dictum lorem, quis vulputate nisi leo vitae justo. Quisque suscipit efficitur ante vel ornare. Ut porta tortor ut rhoncus venenatis. Ut quis urna sed velit vehicula luctus quis quis libero. Fusce aliquet tortor in ex consectetur viverra. Sed finibus rutrum nibh. Maecenas at bibendum neque. Donec mauris felis, sagittis eu tristique in, facilisis eget massa. Donec tristique sem mauris, ac maximus nibh congue at. Donec molestie euismod eros vel efficitur. Morbi ac ipsum ullamcorper, consequat orci sed, maximus sapien.

Pellentesque faucibus dolor ac sem viverra, id placerat massa feugiat. Pellentesque tempus dictum congue. Pellentesque viverra odio vitae facilisis lacinia. Cras molestie diam sit amet ligula vestibulum commodo. Donec sagittis finibus leo, ut consequat velit lobortis vel. Mauris dignissim molestie magna ut posuere. Aliquam dignissim mattis massa, sit amet mattis eros dapibus at.

Quisque dictum, libero semper aliquet imperdiet, magna velit egestas massa, congue elementum nibh neque vel lectus. Sed volutpat tristique tortor non accumsan. Sed a convallis lorem, non commodo nunc. Sed eget lacinia nulla. Fusce malesuada blandit pulvinar. Fusce magna orci, scelerisque id tellus eget, vulputate laoreet odio. Pellentesque cursus aliquet leo. Etiam eget porttitor tortor, vel egestas est. Interdum et malesuada fames ac ante ipsum primis in faucibus. Donec tincidunt ipsum elit, in aliquet nibh consectetur et. Duis ac vulputate odio, vel elementum mi. Sed ut augue tortor.</p>
        </div>
    )

    const About = (
        <div className="TOS">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nec arcu vitae turpis finibus luctus ut vitae nisl. Aliquam vulputate urna id diam placerat imperdiet nec vitae ligula. Nullam mollis est sed augue mattis scelerisque. Sed sodales venenatis efficitur. Quisque orci turpis, luctus sed nulla sed, condimentum interdum urna. Donec hendrerit sed nunc in tempus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Cras pharetra interdum erat. Phasellus tortor urna, faucibus sed lacus eu, hendrerit dapibus quam. Integer id justo quis nisl aliquet bibendum at eget lectus.

Phasellus a lorem at nunc luctus facilisis id et risus. Nunc non sapien eget felis gravida tempor. Phasellus aliquam libero non orci porttitor sollicitudin. Vivamus consectetur metus eget ipsum sodales, eget vehicula lacus feugiat. Curabitur orci nulla, pharetra vitae nisi a, vehicula feugiat purus. Aliquam sodales laoreet sapien et egestas. Nam tincidunt est lorem, vitae porttitor sem tempus ut. Vivamus facilisis, metus sed gravida ultrices, nulla enim maximus odio, id consectetur ante urna et mi. Nulla porta felis vitae turpis fringilla aliquam. Pellentesque elementum nulla et purus egestas convallis.

Cras sagittis, leo non blandit vehicula, diam eros dictum lorem, quis vulputate nisi leo vitae justo. Quisque suscipit efficitur ante vel ornare. Ut porta tortor ut rhoncus venenatis. Ut quis urna sed velit vehicula luctus quis quis libero. Fusce aliquet tortor in ex consectetur viverra. Sed finibus rutrum nibh. Maecenas at bibendum neque. Donec mauris felis, sagittis eu tristique in, facilisis eget massa. Donec tristique sem mauris, ac maximus nibh congue at. Donec molestie euismod eros vel efficitur. Morbi ac ipsum ullamcorper, consequat orci sed, maximus sapien.

Pellentesque faucibus dolor ac sem viverra, id placerat massa feugiat. Pellentesque tempus dictum congue. Pellentesque viverra odio vitae facilisis lacinia. Cras molestie diam sit amet ligula vestibulum commodo. Donec sagittis finibus leo, ut consequat velit lobortis vel. Mauris dignissim molestie magna ut posuere. Aliquam dignissim mattis massa, sit amet mattis eros dapibus at.

Quisque dictum, libero semper aliquet imperdiet, magna velit egestas massa, congue elementum nibh neque vel lectus. Sed volutpat tristique tortor non accumsan. Sed a convallis lorem, non commodo nunc. Sed eget lacinia nulla. Fusce malesuada blandit pulvinar. Fusce magna orci, scelerisque id tellus eget, vulputate laoreet odio. Pellentesque cursus aliquet leo. Etiam eget porttitor tortor, vel egestas est. Interdum et malesuada fames ac ante ipsum primis in faucibus. Donec tincidunt ipsum elit, in aliquet nibh consectetur et. Duis ac vulputate odio, vel elementum mi. Sed ut augue tortor.</p>
        </div>
    )

    const General = (
      <div className="general">
        <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="reset-password-input" type="password" placeHolder="New Password" />
        <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="reset-password-input" type="password" placeHolder="Confirm Password" />
        <Button customClass="submit-password" handler={() => handleUpdatePassword()} text="Submit" />
        <p>{changedMessage}</p>
      </div>
    )

    const Delete = (
      <div className="general">
        <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="reset-password-input" type="password" placeHolder="Confirm Password" />
        <Button customClass="submit-password" handler={() => handleDeleteUser()} text="Delete" />
        <p>{changedMessage}</p>
      </div>
    )

    const questions = ["Why"]

    const answers = ["I don't know"]

    const FAQ = (
        <div className="FAQ">
            {questions.map((question, idx) => {
                return (
                    <div className="FAQ-container">
                        <h3 className="question">
                            {question}
                        </h3>
                        <p className="answer">
                            {answers[idx]}
                        </p>
                    </div>
                )
            })}
        </div>
    )

    const renderSubSetting = () => {
        switch (subSetting) {
            case 0: 
                return General
            case 2: 
                return <Stripe ecosphere={ecosphere} />
            case 3: 
                return TOS
            case 5:
                return FAQ
            case 6:
                return About
            case 8:
                return Delete
            default: 
                return null
        }
    }
  
    const handleClick = () => {
      animateMenuIcon.start({ ...menuIcon, transform: 'scale(1, 0)' });
      setTimeout(() => {
        setX(!x);
        animateMenuIcon.start({ ...menuIcon, transform: 'scale(1.1, 1)' });
        setOpen(!open);
      }, [300]);
    };

    const mainSettings = [
        "General",
        "Organizations",
        "Subscription",
        "Terms of Service",
        "Help/Feedback",
        "FAQ",
        "About",
        "Logout",
        "Delete User"
    ]
  
  
    const s = {
      config: { clamp: true, mass: 1, tension: 1500, friction: 100 },
      backgroundColor: backgroundColor,
      borderRadius: '0px',
      opacity: open ? 1 : 0,
      x: 20,
      height: open ? '2em' : '0em',
      margin: 0,
      display: "flex",
      justifyContent: "center",
      from: { opacity: 0, x: 20, height: '0em' },
    };
    const content = [
      <p className="menu-item" onClick={() => home()}>
        Home
      </p>,
      <p className="menu-item" onClick={() => save()}>
        Save
      </p>,
      <p className="menu-item" onClick={() => pdfExport()}>
        Export
      </p>,
      <p className="menu-item" onClick={() => setSettingsOpen(!settingsOpen)}>Settings</p>,
      <p className="menu-item">Sign Out</p>,
      ...customBurger
    ];
  
    const catalogContent = [
      <p className="menu-item" onClick={() => setSettingsOpen(!settingsOpen)}>Settings</p>,
      <p className="menu-item">Sign Out</p>,
      ...customBurger
    ];
    return (
      <div>
        <div>
          <Trail
            customClass={'menu-items'}
            open={open}
            styles={s}
            content={catalog ? catalogContent : content}
          />
        </div>
        <div onClick={() => handleClick()}>
          <a.img src={x ? X : Menu} style={menuIcon} />
        </div>
        <a.div style={settingsStyle} className="settings">
            <a.div style={subSettingStyle} className="sub-setting">
                <CircleButton customClass="close-settings" text={<img style={{height: "20px", width: "20px"}} src={back} />} handler={() => handleBack()} />
                {renderSubSetting()}
            </a.div>
            <CircleButton customClass="close-settings" text="X" handler={() => setSettingsOpen(false)} />
            {mainSettings.map((setting, idx) => {
                return (
                    <Button customClass="setting" text={setting} handler={() => setSubSetting(idx)} />
                )
            })}
        </a.div>
      </div>
    );
  };
  
  export default Omnibar;