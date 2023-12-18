import React, { useState } from 'react' 
import CircleButton from 'circle-button'
import calendar from './assets/calendar.svg'
import Button from 'button'
import { useSpring, a } from 'react-spring'

const DateButton = (props) => {
    const {dates, handler} = props
    const [open, setOpen] = useState(false)
    const optionStyles = useSpring({
        opacity: open ? 1 : 0,
        height: open ? "12em" : "0em"
    })
    return (
        <div className="manual-date-container">
            <span className="datepicker-toggle">
            <span className="datepicker-toggle-button"><CircleButton handler={() => setOpen(!open)} customClass="upload-button" text={<img src={calendar} alt="calendar" />} /></span>
            <a.div style={optionStyles} className="date-button-input">
                {dates.map((date, idx) => {
                    return (
                        <Button key={idx} customClass="datepicker-option" handler={() => handler(date)} text={date} />
                    )
                })}
            </a.div>
            </span>
        </div>
    )
}

export default DateButton