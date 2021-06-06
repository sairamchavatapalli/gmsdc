const generateNormalText = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "normalText": {
            "type": "object",
            "objectId": "lt1Metadata",
            "bgImg": data.image,
            "logoUrl": "https://gmsdc.s3.amazonaws.com/InfosmartGMSDC.png",
            "title": data.title,
            "text": data.text,
            "hintText": data.hintText,
            "headerBackButtonCommand": data.headerBackButtonCommand,
        }
    }
    return dataSources;
}

module.exports = {
    generateNormalText
}