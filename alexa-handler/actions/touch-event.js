const GC = require('../constants.json')
const intents = require('./intents');
const { GoBackHandler } = require('./go-back');

const TouchHandler = (handlerInput) => {

    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    const { request } = handlerInput.requestEnvelope;
    let arguments = request.arguments;
    let argument = arguments[0];
    let speechText = `Sorry, Unable to process you input`

    // Test Simulator is sending JSON while device will send String
    try { argument = JSON.parse(argument); } catch (e) {}

    console.log('Touch event arguments: ' + JSON.stringify(argument));

    if(argument === "goBack") return GoBackHandler(handlerInput, arguments)
    else if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.MENU_ITEM){
            if(argument === "cert") return intents.GetCertifiedHandler(handlerInput)
            else if(argument === "events") return intents.askForMonth(handlerInput);
            else if(argument === "mbe")  return intents.displayMbeList(handlerInput);
            else if(argument === 'tv') return intents.displayMediaList(handlerInput);
        }    
        else if(curContext === GC.CONTEXTS.MBE_MENU) return intents.playMbeSpotlight(handlerInput, argument) ;
        else if(curContext === GC.CONTEXTS.EVENT_LIST) return intents.showEventByNameAndMonth(handlerInput, arguments[0], arguments[1])
        else if(curContext === GC.CONTEXTS.GMSDC_SPOTLIGHT) return intents.playGmsdcSpotlight(handlerInput, argument);
        else if(curContext === GC.CONTEXTS.GMSDC_SPOTLIGHT_DATA || curContext === GC.CONTEXTS.GET_CERTIFIED){
            let type = arguments[0];
            let curMediaId = arguments[1];
            if(curMediaId === 'getCertified') speechText = `Sorry, there are no more certification audios to play. What else do you want to next?`
            else if(type === "nextMedia" || type === "previousMedia") return intents.PreviousNextGmsdcSpotlight(handlerInput, curMediaId, type)
            else if(type === "endVideo"){
                if(curContext === GC.CONTEXTS.GET_CERTIFIED) speechText = `Try say "go back" to return back to main menu. What else do you want to next?`
                else speechText = `You can say "play next video" to play next or say "go back" to return back. What else do you want to next?`
            } 
        }
    }

    return responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
}

module.exports = {
    TouchHandler
}