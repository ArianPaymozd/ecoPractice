import { useEffect, useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { useUniversalState } from "../../../../Context";
import { Keyboard } from "react-native";
import { useDispatch } from "react-redux";
import { editElement } from "../../../slices/docsDataSlice";

const HighlightableText = ({input = true, style, handler, text, setSelectedText, highlighted=[], differentColor=[], focused, setFocused, height, isSelected, vAlign = "flex-start", canvas = true, useCanvasHelpers = {}, page = 0}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();
  const inputRef = useRef(null);
  const {
    selected,
    setSelected,
    resizeHeight,
    editingTable
  } = useCanvasHelpers;
  const dispatch = useDispatch()

  useEffect(() => {
    if (!isSelected) return
    if (focused) {
      inputRef?.current.focus();
    } else {
      inputRef?.current?.blur();
    }
  }, [focused, isSelected]);

  const returnText = () => {
    if (!text.length && page === 0) return <Text style={{color: "rgba(0,0,0,0.3)"}}>Text</Text>
    const result = text.split("").map((char, index) => {
      const highlightMatch = highlighted.find(item => item.start <= index && item.end > index);
      return <Text style={{backgroundColor: highlightMatch?.color, color: "black"}}>{char}</Text>
    })
    if (page !== 0) {
      result.push(<Text style={{color: "black"}}>{" "}</Text>)
      result.push(<Text style={{color: "black"}}>{page}</Text>)
    }
    return result
  }


  return (
    <>
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: "100%",
        width: "100%",
        justifyContent: vAlign,
      }}
    >
    {canvas && <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: "100%",
        width: "100%",
        justifyContent: vAlign,
        zIndex: 3,
      }}
    >
      <Text 
        style={{
          ...style,
          height: height,
          marginTop: getResponsiveHeight(5)
        }}
      >{returnText()}</Text>
    </View>}
      {input && focused && <TextInput 
        ref={inputRef}
        style={{
          ...style, 
          color: "rgba(0,0,0,0)", 
          zIndex: 7,
          lineHeight: style.fontSize + 2,
        }}
        value={text}
        onChangeText={handler}
        keyboardAppearance='dark'
        multiline={true}
        onSubmitEditing={() => setFocused(false)}
        onSelectionChange={(event) => {
          const {start, end} = event.nativeEvent.selection;
          const string = text.slice(start, end);
          setSelectedText({text: string, start: start, end: end, color: "rgba(56, 134, 199, .4)"});
        }}
        onContentSizeChange={(event) => {
          if (editingTable) return
          console.log(event.nativeEvent.contentSize.height, selected.height)
          const height = event.nativeEvent.contentSize.height + getResponsiveHeight(5)
            const newElement = {...selected, height: height}
            dispatch(editElement(newElement))
            setSelected(newElement)
            resizeHeight.value = height
        }}
      />}
    </View>
    {!canvas && <View
      style={{
        width: "100%",
        justifyContent: vAlign,
      }}
    >
      <Text 
        style={{
          ...style,
          marginTop: getResponsiveHeight(11)
        }}
      >{returnText()}</Text>
    </View>}
    </>
  )
}

export default HighlightableText;