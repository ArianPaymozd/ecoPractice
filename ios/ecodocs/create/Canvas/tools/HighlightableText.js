import { useEffect, useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

const HighlightableText = ({input, style, handler, highlight, text, setSelectedText, terms=[]}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();
  const [lines, setLines] = useState([]);
  const [charWidths, setCharWidths] = useState({});
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890 ".split("");
  const differentColor = [
    {start: 10, end: 15, color: "red"},
  ]

  const returnColoredText = (text) => {
    const used = {}
    return text.split("").flatMap((char, index) => {
      if (used[index] !== undefined) return []
      const startMatch = differentColor.find(item => item.start === index);
      if (startMatch !== undefined) {
        for (let i = startMatch.start; i < startMatch.end; i++) {
          used[i] = startMatch.color
        }
        return [<Text style={{color: startMatch.color}}>{text.substring(startMatch.start, startMatch.end)}</Text>]
      }
      return [char]
    })
  }


  return (
    <View
      style={{
        position: 'relative',
      }}
    >
    {Object.keys(charWidths).length === chars.length && (
      lines.map((line, index) => {
        console.log(terms)
        return terms.map(i => {
          const term = i.text
          const beforeLinesIndex = lines.map(item => item.text).slice(0, index).join("").length;
          if (!line.text.includes(term)) return
          const termIndex = line.text.indexOf(term);
          if (beforeLinesIndex + termIndex === i.index) {
            console.log(i.text, "found")
          } else {
            console.log(i.text, beforeLinesIndex + termIndex, i.index)
          }
          if (beforeLinesIndex + termIndex !== i.index) return
          const beforeTerm = line.text.slice(0, termIndex).split("").reduce((acc, char) => acc + charWidths[char], 0);
          const termWidth = term.split("").reduce((acc, char) => acc + charWidths[char], 0);
          let beforeTermWidth = !isNaN(beforeTerm) ? beforeTerm : 0;
          console.log(term, termWidth, beforeTerm, termIndex,charWidths)
          return (
            <>
              {!isNaN(beforeTerm) && !isNaN(termWidth) && <View
                style={{
                  position: "absolute",
                  top: line.y + (input ? 9 : 0),
                  left: line.x + beforeTermWidth,
                  width: termWidth,
                  height: line.height,
                  backgroundColor: i.color,
                  opacity: .5,
                  zIndex: 1,
                }}
              />}
            </>
          )
        })
      })
    )}
    <Text
      style={{...style, marginTop: getResponsiveHeight(5), position: 'relative', zIndex: 2}}
    >{returnColoredText(text)}</Text>
    <TextInput
      textAlign={style.textAlign}
      multiline={true}
      style={{...style, color: "rgba(0,0,0,0)", position: "absolute", top: 0, left: 0, borderColor: "black", borderWidth: 1, zIndex: 4}}
      value={text}
      onChangeText={handler}
      onSelectionChange={(event) => {
        const {start, end} = event.nativeEvent.selection;
        const selected = text.slice(start, end);
        setSelectedText({text: selected, index: start, color: "blue"});
        console.log(selected)
      }}
    />






    <Text
      style={{
        ...style,
        opacity: 0,
      }}
      suppressHighlighting={false}
      onTextLayout={(event) => {
        const {lines} = event.nativeEvent;
        setLines(lines);
      }}>
      {text}
    </Text>
    {chars.map((char, index) => {
      return !charWidths[char] &&(
        <Text
          style={{
            fontFamily: style.fontFamily,
            fontSize: style.fontSize,
            opacity: 0,
            position: "absolute",
            top: 0,
            left: 0,
          }}
          suppressHighlighting={false}
          onTextLayout={(event) => {
            const {lines} = event.nativeEvent;
            setCharWidths(prev => ({...prev, [char]: lines[0].width}));
          }}>
          {char}
        </Text>
      )
    })}
    </View>
  );
}

export default HighlightableText;