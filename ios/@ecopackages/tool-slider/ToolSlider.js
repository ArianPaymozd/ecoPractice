import React, { useEffect, useState } from 'react'
import { useSpring, a } from 'react-spring'
import Button from 'button'

const ToolSlider = (props) => {
    const {customClass, sliderContent, buttonContent, height, width, handler, open, opener} = props
    const sliderWidth = (sliderContent.length * 3) + (sliderContent.length * .5)
    // this animation creates a horizontal dropdown using scale and width
    const styles = useSpring({ 
        transform: !open ? 'scaleX(0)' : 'scaleX(1)',
        transformOrigin: 'left',
        height: `${height}em`,
        width: width === undefined ? `${sliderWidth}em` : `${width}em`,
        position: 'absolute',
        right: width === undefined ? `${-sliderWidth}em` : `${-width}em`,
        top: '-4px',
        display: 'flex',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        opacity: open ? 1 : 0,
        backgroundColor: '#2895a4',
        paddingTop: '4px',
        paddingBottom: '4px'
     })

     const handleOpen = () => {
        opener()
        handler()
     }

    const buttons = sliderContent.map((item, idx) => {
        return item
    })
    return (
        <div style={{position: 'relative'}} className={customClass}>
            <Button customClass={customClass} text={buttonContent} handler={() => handleOpen()} />
            <a.div style={styles}>
                {buttons}
            </a.div>
        </div>
    )
}

export default ToolSlider