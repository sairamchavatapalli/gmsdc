const generateLTDataSource = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "textListData": {
            "type": "object",
            "objectId": "textListSample",
            "backgroundImage": {
                "contentDescription": null,
                "smallSourceUrl": null,
                "largeSourceUrl": null,
                "sources": [
                    {
                        "url": "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/textlist/AlexaTextListBackground_Light.png",
                        "size": "large"
                    }
                ]
            },
            "title": data.title,
            "headerBackButton": data.headerBackButton || "",
            "listItems": data.listItems,
            "logoUrl": "https://gmsdc.s3.amazonaws.com/InfosmartGMSDC.png",
            "hintText": hintText
        }
    }
    return dataSources;
}

module.exports = {
    generateLTDataSource
}