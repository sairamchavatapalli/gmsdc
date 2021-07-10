const generateTextDs = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "normalText": {
            "type": "object",
            "objectId": "lt1Metadata",
            "bgImg": data.bgImg,
            "logoUrl": data.logoUrl || "", 
            "developedByText": data.developedByText || "",
            "developedByUrl": data.developedByUrl || "",
            "title": data.title,
            "text": data.text,
            "hintText": hintText,
            "headerBackButtonCommand": data.headerBackButtonCommand,
        }
    }
    return dataSources;
}

module.exports = {
    generateTextDs
}