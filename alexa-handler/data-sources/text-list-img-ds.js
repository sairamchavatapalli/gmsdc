const generateTLIDataSource = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "listTemplate1Metadata": {
            "type": "object",
            "objectId": "lt1Metadata",
            "backgroundImage": {
                "contentDescription": null,
                "smallSourceUrl": null,
                "largeSourceUrl": null,
                "sources": [
                    {
                        "url": "https://d2o906d8ln7ui1.cloudfront.net/images/LT1_Background.png",
                        "size": "small",
                        "widthPixels": 0,
                        "heightPixels": 0
                    },
                    {
                        "url": "https://d2o906d8ln7ui1.cloudfront.net/images/LT1_Background.png",
                        "size": "large",
                        "widthPixels": 0,
                        "heightPixels": 0
                    }
                ]
            },
            "title": data.title,
            "hintText": hintText,
            "logoUrl": "https://d2o906d8ln7ui1.cloudfront.net/images/cheeseskillicon.png"
        },
        "listTemplate1ListData": {
            "type": "list",
            "listId": "lt1Sample",
            "properties": {
                "count": data.count,
                "listItems": data.listItems
            },
            "transformers": [
                {
                    "transformer": "ssmlToSpeech",
                    "inputPath": "listItems[*].primaryText",
                    "outputName": "textSpeech"
                }
            ]
        }
    }
    return dataSources;
}

module.exports = {
    generateTLIDataSource
}