const AWS = require('aws-sdk');
const csv = require('csvtojson');
var path = require('path')

const SESConfig = {
  accessKeyId: process.env.AWS_ACCESS_KEY || 'AKIA3WCBVAMKXE7G332Y',
  secretAccessKey: process.env.AWS_SECRET_KEY || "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"
}

AWS.config.update(SESConfig);

const S3 = new AWS.S3();

console.log('process.env.S3_BUCKET', process.env.S3_BUCKET);
console.log('process.env.S3_KEY', process.env.S3_KEY)
console.log('process.env.ENV_TYPE', process.env.ENV_TYPE)

const params = {
  Bucket: process.env.S3_BUCKET,
  Key: process.env.S3_KEY
};

const getEventsFromBucket = async () => {
  try {
    const stream = S3.getObject(params).createReadStream();
    const json = await csv().fromStream(stream);
    console.log("JSON FILE: " + JSON.stringify(json));
    return json;
  }
  catch(err){
    
  }
}

const getEventFromLocal = async () => {
  try {
    let csvFilePath = path.join(__dirname, 'gmsdc_events.csv');
    const jsonArray = await csv().fromFile(csvFilePath);
    //console.log('jsonArray', jsonArray)
    return jsonArray;
  }
  catch(err){

  }
}

const getValueBySlot = (slot) => {
    let value = slot && slot.resolutions && slot.resolutions.resolutionsPerAuthority && 
                slot.resolutions.resolutionsPerAuthority[0] && slot.resolutions.resolutionsPerAuthority[0].values
                && slot.resolutions.resolutionsPerAuthority[0].values[0] && slot.resolutions.resolutionsPerAuthority[0].values[0].value
                && slot.resolutions.resolutionsPerAuthority[0].values[0].value.name
    return value
}

module.exports = {
    getValueBySlot,
    getEventsFromBucket,
    getEventFromLocal
}