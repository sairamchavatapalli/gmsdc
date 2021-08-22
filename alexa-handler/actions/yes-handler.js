const intents = require('./intents');
const GC = require('../constants.json')

const YesHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Sorry, I didn't get that can you repharse that!`;
    let repromptText = speechText

    if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.SHOW_MENU) return intents.MainMenuHandler(handlerInput);    
        else if( curContext === GC.CONTEXTS.SHOW_EVENT) return intents.showEventByNameAndMonth(handlerInput, sessionAttributes.eventId);    
        else if( curContext === GC.CONTEXTS.EVENT_LIST){
            speechText = `Please say the event name to know more about it.`;
            repromptText = speechText + ' or, say go back to return back to menu'
        }  
    }

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()

}

module.exports = {
    YesHandler
}