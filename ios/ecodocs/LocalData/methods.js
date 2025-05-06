import AsyncStorage from "@react-native-async-storage/async-storage"

export const findOne = async (collection, match) => {
  const data = JSON.parse(await AsyncStorage.getItem(collection))
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      return i
    }
  }
  return null
}

export const find = async (collection, match) => {
  const data = JSON.parse(await AsyncStorage.getItem(collection))
  const res = []
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      res.push(i)
    }
  }
  return res
}

export const findOneAndUpdate = async (collection, match, update) => {
  const data = await JSON.parse(await AsyncStorage.getItem(collection))
  let found = false
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      for (const key of Object.keys(update)) {
        i[key] = update[key]
      }
      i.offlineEdited = true
      data[index] = i
      found = true
      break
    }
  }
  return found ? data : null
}

export const updateMany = async (collection, match, update) => {
  const data = JSON.parse(await AsyncStorage.getItem(collection))
  if (!data || !data.length) return null
  const newData = [...data]
  let found = false
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      for (const key of Object.keys(update)) {
        i[key] = update[key]
      }
      i.offlineEdited = true
      newData[index] = i
      found = true
    }
  }
  return found ? newData : null
}

export const deleteOne = async (collection, match) => {
  const data = JSON.parse(await AsyncStorage.getItem(collection))
  const newData = [...data]
  let found = false
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      i.DELETE_ME = true
      i.offlineEdited = true
      newData[index] = i
      found = true
      break
    }
  }
  return found ? newData : null
}


export const deleteMany = async (collection, match) => {
  const data = JSON.parse(await AsyncStorage.getItem(collection))
  const newData = [...data].filter(i => i !== null)
  let found = false
  for (const index in newData) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      i.DELETE_ME = true
      i.offlineEdited = true
      newData[index] = i
      found = true
    }
  }
  return found ? newData.filter(i => i !== null) : null
}

export const insert = async (collection, newData) => {
  const data = JSON.parse(await AsyncStorage.getItem(collection))
  const res = [...data, newData]
  return res
}
