import AsyncStorage from "@react-native-async-storage/async-storage";
import store from "../../../store";
import { findOne, find, findOneAndUpdate, updateMany, deleteOne, deleteMany, insert } from "../methods.js";

export const addElementsHelper = async (formID, versionID, versionNumber, elements, replace = false) => {
    if (replace) {
        const Elements = JSON.parse(await AsyncStorage.getItem("Elements"));
        const newElements = [...Elements].map((element) => {
            if (elements.some((e) => e._id === element._id)) {
                return elements.find((e) => e._id === element._id);
            } else {
                return element;
            }
        })
        await AsyncStorage.setItem("Elements", JSON.stringify(newElements));
        store.dispatch({type: 'docs/replaceElementsModel', payload: newElements})
        return newElements
    } else {
        const Elements = JSON.parse(await AsyncStorage.getItem("Elements"));
        const newElements = [...Elements, ...elements];
        await AsyncStorage.setItem("Elements", JSON.stringify(newElements));
        store.dispatch({type: 'docs/replaceElementsModel', payload: newElements})
        return newElements
    }
    // const newEls = replace ? [...] : []
    // const Elements = JSON.parse(await AsyncS)
    // for (const element of [...elements]) {
    //     if (!replace) {
    //         delete element._id;
    //         const newElement = new Element({
    //             ...element,
    //             formID: formID,
    //             versionID: versionID,
    //             versionNumber: versionNumber,
    //         });
    //         await newElement.save();
    //     } else {
    //         const id = element._id;
    //         delete element._id;
    //         delete element.__v;
    //         delete element.formID;
    //         delete element.versionID;
    //         delete element.versionNumber
    //         element.index = element.index ? parseInt(element.index) : 0
    //         console.log(element, id)
    //         await Element.findOneAndUpdate(
    //             {_id: id},
    //             {
    //                 $set: {
    //                     ...element,
    //                 },
    //             }
    //         )
    //     }
    // }
    // const newElements = Element.find({formID: formID, versionID: versionID})
    // return newElements
}

export const updateElementsController = async (req) => {
    const {formID, versionID, versionNumber, elements} = req;
    const newElements = await addElementsHelper(formID, versionID, versionNumber, elements, true);
    return newElements
}

export const updateElementImageController = async (req) => {
    const {element, key, image} = JSON.parse(req.data)
    const newElements = await findOneAndUpdate(
        "Elements",
        {_id: element._id},
        {
            [key]: image,
        }
    )
    store.dispatch({type: 'docs/replaceElementsModel', payload: newElements})
}

export const addElementsController = async (req) => {
    const {formID, versionID, versionNumber, elements} = req;
    await addElementsHelper(formID, versionID, versionNumber, elements);
}

export const getElementsHelper = async (formID, versionID) => {
    const elements = await find(
      "Elements",
      {formID: formID, versionID: versionID}
    )
    return elements
}

export const getElementsController = async (req) => {
  const {formID, versionID} = req;
  const elements = await getElementsHelper(formID, versionID);
  return elements
}

export const updateElementAttributeHelper = async (elementID, versionID, key, value) => {
    const newElements = await findOneAndUpdate(
        "Elements",
        {_id: elementID, versionID: versionID},
        {
            [key]: value,
        },
    )
    store.dispatch({type: 'docs/replaceElementsModel', payload: newElements})
}

export const updateElementAttributeController = async (req) => {
    const {elementID, versionID, key, value} = req;
    await updateElementAttributeHelper(elementID, versionID, key, value);
}

export const deleteElementController = async (req) => {
    const {elementID, versionID} = req;
    const newElements = await deleteOne("Elements", {elementID: elementID, versionID: versionID})
    store.dispatch({type: 'docs/replaceElementsModel', payload: newElements})
}

export const deleteFormElementsHelper = async (formID) => {
    const newElements = await deleteMany("Elements", {formID: formID})
    store.dispatch({type: 'docs/replaceElementsModel', payload: newElements})
}
