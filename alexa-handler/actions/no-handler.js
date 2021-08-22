const intents = require('./intents');
const GC = require('../constants.json')

const NoHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Sorry, I didn't get that can you repharse that!`;

    if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.SHOW_MENU || curContext === GC.CONTEXTS.EVENT_LIST) speechText = 'What else i can do for you?'
        else if( curContext === GC.CONTEXTS.SHOW_EVENT) {
            speechText = 'Would you like to go to the main menu?'
            contexts.unshift(GC.CONTEXTS.SHOW_MENU)
        }   
    }

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    NoHandler
}