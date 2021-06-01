const generateBT2DataSource = ( data ) => {
    let hintText = '';
    if(data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "bodyTemp2Data": {
            "type": "object",
            "objectId": "detailImageRightSample",
            "backgroundImage": {
                "contentDescription": null,
                "smallSourceUrl": null,
                "largeSourceUrl": null,
                "sources": [
                    {
                        "url": data.backgroundImage || "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/detail/DetailListBackground_Dark.png",
                        "size": "small"
                    }
                ]
            },
            "title": data.title || "",
            "headerBackButton": data.headerBackButton || "",
            "subtitle": data.subtitle || "",
            "image": {
                "contentDescription": "",
                "smallSourceUrl": null,
                "largeSourceUrl": null,
                "sources": [
                    {
                        "url": data.image || "",
                        "size": "large"
                    }
                ]
            },
            "textContent": {
                "primaryText": {
                    "type": "PlainText",
                    "text": data.primaryText || ""
                }
            },
            "properties":{
                "text": "<speak>"+data.primaryText+"</speak>"
            },
            "transformers": [{
                "transformer": "ssmlToSpeech",
                "inputPath": "text",
                "outputName": "textToSpeech"
            }],
            "logoUrl": "https://gmsdc.s3.amazonaws.com/InfosmartGMSDC.png",
            "hintText": hintText 
        }
    }
    return dataSources
}

module.exports = generateBT2DataSource