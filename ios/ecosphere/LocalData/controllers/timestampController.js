import mongoose from "mongoose";
import TimestampSchema from '../models/timestampModel.js';

const Timestamp = mongoose.model('Timestamp', TimestampSchema);

export const addTimestamp = async (timestampObj) => {
    timestampObj.time = Date.now();
    timestampObj.value = JSON.stringify(timestampObj.value);
    let newTimestamp = new Timestamp(timestampObj);
    await newTimestamp.save();
}

export const addAssetTimestamp = async (req, res) => {
    try {
        await addTimestamp(req.body);
        res.status(200).json({ message: 'Timestamp added' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const getTimestampsHelper = async (timestamp) => {
    return await Timestamp.find({time: {$gte: timestamp}});
}

export const getTimestamps = async (req, res) => {
    try {
        const timestamps = await getTimestampsHelper(req.body.timestamp);
        res.status(200).json(timestamps);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const getTimestampsByAssetHelper = async (idType, id, time) => {
    const timestamp = await Timestamp.find(
        {[`${idType}`]: id, time: {$gte: time}}
    );
    return timestamp;
}

export const getTimestampsByAsset = async (req, res) => {
    try {
        const timestamps = await getTimestampsByAssetHelper(req.body.idType, req.body.id, req.body.time);
        res.status(200).json(timestamps);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}