import { useEffect, useRef, useState } from "react";
import { Image, View } from "react-native";
import { Svg } from "react-native-svg";
import Letter from "./ecosphere/animations/LetterAnimaton";

const ImageLoader = ({img, style = {borderWidth: 0}}) => {
    const [loaded, setLoaded] = useState(false);
    const [progress, setProgress] = useState(0);
    const [toggle, setToggle] = useState(false);
    const toggleRef = useRef(null)
    toggleRef.current = toggle;
    useEffect(() => {
    let timeout = setTimeout(() => {
        setToggle(true);
    }, 10);
      return () => {
        clearTimeout(timeout);
      };
    }, []);

    useEffect(() => {
        let interval = setInterval(() => {
            if (toggleRef.current) {
                setToggle(false);
            } else {
                setToggle(true);
            }
        }, 3000);
        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <View style={{position: 'relative', ...style, overflow: 'hidden'}}>
            <Image style={{height: style.borderWidth ? style.height - (style.borderWidth * 2) : style.height , width: style.borderWidth ? style.width - (style.borderWidth * 2) : style.width}} source={{uri: img}} onProgress={(e) => {
                const {loaded, total} = e.nativeEvent;
                if (loaded === total) {
                    setLoaded(true);
                }
            }} />
            {!loaded && 
                <Svg style={{position: 'absolute'}} width={style.width} height={style.height} viewBox='0 0 197 201' fill='none' xmlns='http://www.w3.org/2000/svg'>
                    <Letter
                    d='M41.2367 152.041C41.2367 152.041 39.1186 130.508 41.7517 112.192C43.4448 100.799 46.0117 89.5581 49.43 78.5687C49.43 78.5687 54.5919 79.5455 51.7995 111.481C49.007 143.417 46.0437 150.072 46.0437 150.072C46.0437 150.072 66.2329 124.908 63.6128 92.0365C60.9928 59.165 53.4735 48.4219 53.4735 48.4219C53.4735 48.4219 35.3588 67.4476 30.9132 96.5781C26.4676 125.709 41.2367 152.041 41.2367 152.041Z'
                    loader={false}
                    progress={0}
                    color='#99ca3c'
                    toggle={toggle}
                    loop={true}
                    fillDelay={1600}
                    delay={0}
                    />
                    <Letter
                    d='M81.2799 159.668C81.2799 159.668 73.707 132.48 99.5435 100.978C125.38 69.4758 178.74 65.078 178.74 65.078C178.74 65.078 185.396 96.1026 162.62 126.168C139.845 156.233 86.8197 163.614 86.8197 163.614C86.8197 163.614 110.131 147.418 129.676 127.608C141.585 115.514 152.434 102.423 162.105 88.4777C162.105 88.4777 144.126 92.0981 125.309 109.022C106.492 125.945 81.2799 159.668 81.2799 159.668Z'
                    loader={false}
                    progress={0}
                    color='#99ca3c'
                    toggle={toggle}
                    loop={true}
                    fillDelay={1600}
                    delay={0}
                    />
                </Svg>
            }
        </View>
    )
}

export default ImageLoader;