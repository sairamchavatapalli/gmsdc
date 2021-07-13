const intents = require('./intents');
const GC = require('../constants.json')

const GoBackHandler = (handlerInput, arguments) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let speechText = `Sorry, The command not available for this screen.`;
    let repromptText = 'Please try some other or say "help" for help!';
    speechText += repromptText
    delete sessionAttributes.eventData
    if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.MBE_MENU || curContext === GC.CONTEXTS.EVENT_LIST || curContext === GC.CONTEXTS.GET_CERTIFIED || curContext === GC.CONTEXTS.GMSDC_SPOTLIGHT){
            if(curContext === GC.CONTEXTS.EVENT_LIST) delete sessionAttributes.eventData
            return intents.MainMenuHandler(handlerInput);
        } 
        else if(curContext === GC.CONTEXTS.MBE_MEM) return intents.displayMbeList(handlerInput);
        else if(curContext === GC.CONTEXTS.GMSDC_SPOTLIGHT_DATA) return intents.displayMediaList(handlerInput)
        else if(curContext === GC.CONTEXTS.EVENT_FOUND){
           let goBackArguments =  sessionAttributes.goBackArguments; 
           let month = goBackArguments[0] || arguments[1] ;
           delete sessionAttributes.goBackArguments
           return intents.showEventForMonth(handlerInput, month);
        }
    }

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}

module.exports = { 
    GoBackHandler 
}