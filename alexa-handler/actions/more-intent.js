const intents = require('./intents');
const GC = require('../constants.json')

const MoreIntentHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let speechText = `Sorry, I didn't understand that, Can you say it again`;

    if(contexts.length > 0){
        let curContext = contexts[0];
        if(curContext === GC.CONTEXTS.VIDEOS_LIST){
            let page = sessionAttributes.videoListPage || 0
            return intents.displayVideosList(handlerInput, page+1)
        } 
    }

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

module.exports = { 
    MoreIntentHandler 
}