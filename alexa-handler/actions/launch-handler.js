const GC = require('../constants.json')
const bodyTemp2Doc = require('../templates/body-template2-leftImg.json');
const generateBT2DataSource = require('../data-sources/body-temp2-leftImg-ds')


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
            image: "https://static1.squarespace.com/static/5046029284ae39da43aa47a2/t/56245363e4b006ea8cf33066/1445221220781/?format=1500w",
            primaryText: speechText,
            hintText: repromptText
        }
        responseBuilder.addDirective({
            type: 'Alexa.Presentation.APL.RenderDocument',
            version: '1.0',
            token: "launchToken",
            document: bodyTemp2Doc,
            datasources: generateBT2DataSource(data)
        })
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