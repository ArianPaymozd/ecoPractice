import AWS from 'aws-sdk';
import { updateLogo, updateProfilePicture } from './fetchHelpers';


const REACT_APP_ECOSCAN_REGION="us-east-1"
const REACT_APP_ECOSCAN_BUCKET="ecoscantests"
const REACT_APP_ECOSPHERE_BUCKET="ecospheretest"
const REACT_APP_ECOSNAP_REGION="us-west-1"
const REACT_APP_ECOSPHERE_REGION="us-west-1"
const REACT_APP_ACCESS_KEY_ID="AKIAR7SMBABK7YSCLHUX"
const REACT_APP_SECRET_ACCESS_KEY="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"

AWS.config.update({
    accessKeyId: REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: REACT_APP_SECRET_ACCESS_KEY,
});


const fetchImageFromUri = async (uri) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
  };

export const deleteFromAWS = async (bucket, region, projectID, subProjectID) => {
    AWS.config.update({ region: region });
    const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
    let bucketParams = {
        Bucket: bucket,
        Prefix: `/${projectID}/${subProjectID}`,
    };
    const deleteParams = {
        Bucket: bucket,
        Delete: { Objects: [] },
    };
    s3.listObjects(bucketParams, function (err, listedObjects) {
        listedObjects.Contents.forEach(({ Key }) => {
            deleteParams.Delete.Objects.push({ Key });
        });

        s3.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
            else console.log(data); // successful response
        });
    });
}

const createPaths = (bucketName, pathString, projectID, aaID) => {
    AWS.config.update({ region: REACT_APP_ECOSCAN_REGION });
    const path = `${projectID}/${aaID}/${pathString}`;
    const objectParams = { Bucket: bucketName, Key: path };
    const uploadPromise = new AWS.S3({ apiVersion: '2006-03-01' })
        .putObject(objectParams)
        .on('httpUploadProgress', function (progresss) {})
        .promise();

    uploadPromise.then(function (data) {
        console.log('Successfully created path ' + path);
    });
};

export const editProfilePicture = async (userEmail, file) => {
    const myBucket = new AWS.S3({
        params: { Bucket: REACT_APP_ECOSPHERE_BUCKET},
        region: REACT_APP_ECOSPHERE_REGION,
    })
    const image = await fetchImageFromUri(file.uri)
    AWS.config.update({ region: REACT_APP_ECOSPHERE_REGION });
    const params = {
      Body: image,
      Bucket: REACT_APP_ECOSPHERE_BUCKET,
      Key: `${userEmail}/profile/${file.name}`
    };
    const upload = new AWS.S3({apiVersion: "2006-03-01"}).putObject(params)
    .on('httpUploadProgress', (evt) => {
      console.log(Math.round((evt.loaded / evt.total) * 100))
    })
    .promise()
    await upload

    const signedParams = {Bucket: params.Bucket, Key: params.Key, Expires: 2628002};
    const url = myBucket.getSignedUrl('getObject', signedParams);
    const imageLink = url
    await updateProfilePicture(userEmail, imageLink)
    return imageLink
}


export const editLogo = async (orgCode, file) => {
    const myBucket = new AWS.S3({
        params: { Bucket: REACT_APP_ECOSPHERE_BUCKET},
        region: REACT_APP_ECOSPHERE_REGION,
    })
    const image = await fetchImageFromUri(file.uri)
    AWS.config.update({ region: REACT_APP_ECOSPHERE_REGION });
    const params = {
      Body: image,
      Bucket: REACT_APP_ECOSPHERE_BUCKET,
      Key: `${orgCode}/logo/${file.name}`
    };
    const upload = new AWS.S3({apiVersion: "2006-03-01"}).putObject(params)
    .on('httpUploadProgress', (evt) => {
      console.log(Math.round((evt.loaded / evt.total) * 100))
    })
    .promise()
    await upload

    const signedParams = {Bucket: params.Bucket, Key: params.Key, Expires: 2628002};
    const url = myBucket.getSignedUrl('getObject', signedParams);
    const imageLink = url
    await updateLogo(orgCode, imageLink)
    return imageLink
}
  
export const createPredefinedPathsOnAWs = (projectID, aaID) => {
    const bucketName = REACT_APP_ECOSCAN_BUCKET;
    createPaths(bucketName, 'jpgTiles/', projectID, aaID);
    createPaths(bucketName, 'json/', projectID, aaID);
    createPaths(bucketName, 'kmz/', projectID, aaID);
    createPaths(bucketName, 'stitchedimage/', projectID, aaID);
    createPaths(bucketName, 'attr0Images/', projectID, aaID);
  };


