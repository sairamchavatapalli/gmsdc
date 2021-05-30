const generateBT2LIDataSource = ( data ) => {
    let  dataSources = {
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
            "logoUrl": "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/logo/logo-modern-botanical-white.png",
            "hintText": data.hintText || ""
        }
    }
    return dataSources
}

module.exports = generateBT2LIDataSource