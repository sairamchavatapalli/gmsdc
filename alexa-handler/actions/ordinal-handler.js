const intents = require('./intents');
const GC = require('../constants.json');

const menuOrdinal = (handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`
    if(number === 0) return intents.GetCertifiedHandler(handlerInput)
    else if(number === 1) return intents.EventsHandler(handlerInput)
    else if(number === 2) return intents.GmsdcTvHandler(handlerInput)
    else if(number === 3) return intents.displayMbeList(handlerInput);

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();   
}

const mbeOrdinal = ( handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;
    let mbesList = GC.DATA.MBESDATA.list
    
    let mbeMem = mbesList[number];
    if(mbeMem) return intents.playMbeSpotlight(handlerInput, mbeMem.id)

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();   
}

const OrdinalHandler = (handlerInput) => {
    const { requestEnvelope, responseBuilder, attributesManager, Alexa } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];
    let number = Alexa.getSlotValue(requestEnvelope, 'number') ;

    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;

    if(contexts.length > 0 && number){
        let indexVal =  Number(number) - 1;
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.MENU_ITEM) return menuOrdinal(handlerInput, indexVal) ;
        else if(curContext === GC.CONTEXTS.MBE_MENU) return mbeOrdinal(handlerInput, indexVal)
    }

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();   

}

module.exports = { 
    OrdinalHandler
}