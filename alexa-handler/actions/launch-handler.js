const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const LaunchHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = `Hi, Welcome to GMSDC, Georgia’s leading small business development and supplier diversity organization.
    Would you like to hear the menu option?`
    let repromptText = `Would you like to hear the menu option?`

    if (handlerInput.hasAplSupport) {
        let text = speechText
        let data = {
            backgroundImage: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/Alexa-Main.jpg",
            title: "GMSDC",
            image: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/mainImages/GMSDC_Img.png",
            primaryText: text,
            hintText: `"show main menu" to see the menu`,
            developedByText: "Developed by",
            developedByUrl: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/mainImages/infosmart-logo.jpeg"
        }
        aplResponse.buildBodyRes(responseBuilder, data);
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.SHOW_MENU);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    LaunchHandler
}