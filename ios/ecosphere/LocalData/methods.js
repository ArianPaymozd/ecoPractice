import AsyncStorage from "@react-native-async-storage/async-storage"

export const findOne = (data, match) => {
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

export const find = (data, match) => {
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
  return res.length > 0 ? res : null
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
      data[index] = i
      found = true
      break
    }
  }
  return found ? data : null
}

export const updateMany = (data, match, update) => {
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
      newData[index] = i
      found = true
    }
  }
  return found ? newData : null
}

export const deleteOne = (data, match) => {
  const newData = [...data]
  let found = false
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      newData.splice(index, 1)
      found = true
      break
    }
  }
  return found ? newData : null
}


export const deleteMany = (data, match) => {
  const newData = [...data]
  let found = false
  for (const index in data) {
    let matched = true
    const i = data[index]
    for (const key of Object.keys(match)) {
      if (i[key] !== match[key]) matched = false
    }
    if (matched) {
      newData.splice(index, 1, null)
      found = true
    }
  }
  return found ? newData.filter(i => i !== null) : null
}

export const insert = (data, newData) => {
  const res = data
  res.push(newData)
  return res
}
