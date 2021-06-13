const GC = require('../constants.json')
const intents = require('./intents');
const { GoBackHandler } = require('./go-back');

const TouchHandler = (handlerInput) => {

    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    const { request } = handlerInput.requestEnvelope;
    let arguments = request.arguments;
    let argument = arguments[0]

    // Test Simulator is sending JSON while device will send String
    try { argument = JSON.parse(argument); } catch (e) {}

    console.log('Touch event arguments: ' + JSON.stringify(argument));

    if(argument === "goBack") return GoBackHandler(handlerInput, arguments)
    else if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.MENU_ITEM){
            if(argument === "events") return intents.askForMonth(handlerInput)
            else if(argument === "mbe")  return intents.displayMbeList(handlerInput);
            else if(argument === 'tv') return intents.displayVideosList(handlerInput);
        }    
        else if(curContext === GC.CONTEXTS.MBE_MENU) return intents.displayMbeMember(handlerInput, argument) ;
        else if(curContext === GC.CONTEXTS.EVENT_LIST) return intents.showEventByNameAndMonth(handlerInput, arguments[0], arguments[1])
        else if(curContext === GC.CONTEXTS.VIDEOS_LIST) return intents.playVideo(handlerInput, argument);
    }
   
    let speechText = `Sorry, Unable to process you input`

    return responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
}

module.exports = {
    TouchHandler
}