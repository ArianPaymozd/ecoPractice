import { useEffect, useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import { Keyboard } from "react-native";

const HighlightableText = ({input = true, style, handler, text, setSelectedText, highlighted=[], differentColor=[], focused, setFocused, height, selected}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();
  const inputRef = useRef(null);

  useEffect(() => {
    if (!selected) return
    if (focused) {
      inputRef?.current.focus();
    } else {
      inputRef?.current?.blur();
    }
  }, [focused, selected]);

  const returnText = () => {
    if (!text.length) return <Text style={{color: "rgba(0,0,0,0.3)"}}>Text</Text>
    const result = text.split("").map((char, index) => {
      const highlightMatch = highlighted.find(item => item.start <= index && item.end > index);
      return <Text style={{backgroundColor: highlightMatch?.color, color: "black"}}>{char}</Text>
    })
    return result
  }


  return (
    <View>
      {input && focused && <TextInput 
        ref={inputRef}
        style={{
          ...style, 
          color: "rgba(0,0,0,0)", 
          position: "absolute", 
          top: 0, 
          left: 0, 
          zIndex: 4
        }}
        value={text}
        onChangeText={handler}
        multiline={true}
        onSubmitEditing={() => setFocused(false)}
        onSelectionChange={(event) => {
          const {start, end} = event.nativeEvent.selection;
          const string = text.slice(start, end);
          setSelectedText({text: string, start: start, end: end, color: "rgba(61, 151, 219, .5)"});
        }}
      />}
      <Text 
        style={{
          ...style,
          marginTop: getResponsiveHeight(5)
        }}
      >{returnText()}</Text>
    </View>
  )
}

export default HighlightableText;

// const HighlightableText = ({input = true, style, handler, highlight, text, setSelectedText, terms=[], differentColor=[], focused, setFocused, height}) => {
//   const {
//     getResponsiveHeight,
//     getResponsiveWidth,
//   } = useUniversalState();
//   const [lines, setLines] = useState([]);
//   const [charWidths, setCharWidths] = useState({});
//   const inputRef = useRef(null);
//   const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890 ".split("");

//   const returnColoredText = (text) => {
//     const used = {}
//     return text.split("").flatMap((char, index) => {
//       if (used[index] !== undefined) return []
//       const startMatch = differentColor.find(item => item.start === index);
//       if (startMatch !== undefined) {
//         for (let i = startMatch.start; i < startMatch.end; i++) {
//           used[i] = startMatch.color
//         }
//         return [<Text style={{color: startMatch.color}}>{text.substring(startMatch.start, startMatch.end)}</Text>]
//       }
//       return [char]
//     })
//   }

//   useEffect(() => {
//     if (focused) {
//       inputRef.current.focus();
//     } else {
//       inputRef?.current?.blur();
//     }
//   }, [focused]);


//   return (
//     <View
//       style={{
//         position: 'relative',
//       }}
//     >
//     {Object.keys(charWidths).length === chars.length && (
//       lines.map((line, index) => {
//         return terms.map(i => {
//           const term = i.text
//           const beforeLinesIndex = lines.map(item => item.text).slice(0, index).join("").length;
//           if (!line.text.includes(term)) return
//           const termIndex = line.text.indexOf(term);
//           if (beforeLinesIndex + termIndex !== i.index) return
//           const beforeTerm = line.text.slice(0, termIndex).split("").reduce((acc, char) => acc + charWidths[char], 0);
//           const termWidth = term.split("").reduce((acc, char) => acc + charWidths[char], 0);
//           let beforeTermWidth = !isNaN(beforeTerm) ? beforeTerm : 0;
//           return (
//             <>
//               {!isNaN(beforeTerm) && !isNaN(termWidth) && <View
//                 style={{
//                   position: "absolute",
//                   top: line.y + getResponsiveHeight(5),
//                   left: line.x + beforeTermWidth,
//                   width: termWidth,
//                   height: line.height,
//                   backgroundColor: i.color,
//                   opacity: .5,
//                   zIndex: 1,
//                 }}
//               />}
//             </>
//           )
//         })
//       })
//     )}
//     <Text
//       style={{...style, marginTop: getResponsiveHeight(5), position: 'relative', zIndex: 2}}
//     >{returnColoredText(text)}</Text>
//     {input && <TextInput
//       ref={inputRef}
//       textAlign={style.textAlign}
//       multiline={true}
//       maxLength={height > lines.reduce((acc, item) => acc + item.height, 0) ? 1000 : text.length}
//       style={{...style, color: "rgba(0,0,0,0)", position: "absolute", top: 0, left: 0, zIndex: 4}}
//       value={text}
//       onChangeText={handler}
//       onSubmitEditing={() => setFocused(false)}
//       onSelectionChange={(event) => {
//         const {start, end} = event.nativeEvent.selection;
//         const selected = text.slice(start, end);
//         setSelectedText({text: selected, index: start, color: "blue"});
//       }}
//     />}






//     <Text
//       style={{
//         ...style,
//         opacity: 0,
//       }}
//       suppressHighlighting={false}
//       onTextLayout={(event) => {
//         const {lines} = event.nativeEvent;
//         setLines(lines);
//       }}>
//       {text}
//     </Text>
//     {chars.map((char, index) => {
//       return !charWidths[char] &&(
//         <Text
//           style={{
//             fontFamily: style.fontFamily,
//             fontSize: style.fontSize,
//             opacity: 0,
//             position: "absolute",
//             top: 0,
//             left: 0,
//           }}
//           suppressHighlighting={false}
//           onTextLayout={(event) => {
//             const {lines} = event.nativeEvent;
//             setCharWidths(prev => ({...prev, [char]: lines[0].width}));
//           }}>
//           {char}
//         </Text>
//       )
//     })}
//     </View>
//   );
// }

// export default HighlightableText;