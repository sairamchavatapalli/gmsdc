const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const LaunchHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = `Hi good morning, Welcome to GMSDC, Georgia’s leading small business development and supplier diversity organization.
                      Would you like to hear the menu option?`
    let repromptText = `show main menu to see the menu`;

    if (handlerInput.hasAplSupport) {
        let data = {
            backgroundImage: "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/detail/DetailListBackground_Dark.png",
            title: "GMSDC",
            image: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/mainImages/GMSDC_Img.png",
            primaryText: speechText,
            hintText: repromptText
        }
        aplResponse.buildBodyRes(responseBuilder, data)
    }
    else{
        responseBuilder
            .speak(speechText)
    } 

    contexts.unshift(GC.CONTEXTS.SHOW_MENU);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    LaunchHandler
}