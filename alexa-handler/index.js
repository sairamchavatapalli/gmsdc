const Alexa = require('ask-sdk-core');
const interceptors = require('./interceptors');
const actionMap = require('./action-mapper')

const LaunchRequestHandler = {
    canHandle(handlerInput) {
      return handlerInput.requestEnvelope.request.type === "LaunchRequest";
    },
    handle(handlerInput) {   
        let speechText = 'Welcome to GMSDC. The Georgia Minority Supplier Development Council is the state of Georgia’s \
        leading small business development and supplier diversity organization. Would you like to hear the menu options?'
        let repromptText = 'Please say open main menu to see the menu!'
    }
}

const IntentRequestHandler = {
    canHandle(handlerInput){
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
    },
    handle(handlerInput){
        let intent = Alexa.getIntentName(handlerInput.requestEnvelope)
        return actionMap.get(intent)
    }
}

/* *
 * SessionEndedRequest notifies that a session was ended. This handler will be triggered when a currently open 
 * session is closed for one of the following reasons: 1) The user says "exit" or "quit". 2) The user does not 
 * respond or says something that does not match an intent defined in your voice model. 3) An error occurs 
 * */
const SessionEndedRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'SessionEndedRequest';
    },
    handle(handlerInput) {
        console.log(`~~~~ Session ended: ${JSON.stringify(handlerInput.requestEnvelope)}`);
        // Any cleanup logic goes here.
        return handlerInput.responseBuilder.getResponse(); // notice we send an empty response
    }
};

const ErrorHandler = {
    canHandle() {
        return true;
    },
    handle(handlerInput, error) {
        const speakOutput = handlerInput.t('ERROR_MSG');
        console.log(`~~~~ Error handled: ${JSON.stringify(error)}`);

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};


exports.handler = Alexa.SkillBuilders.custom()
    .addRequestHandlers(
        LaunchRequestHandler,
        IntentRequestHandler,
        SessionEndedRequestHandler)
    .addErrorHandlers(
        ErrorHandler)
    .addRequestInterceptors(
        interceptors.LocalisationRequestInterceptor,
        interceptors.LoggingRequestInterceptor,
        interceptors.IsAplSupportInterceptor)
    .addResponseInterceptors(
        interceptors.LoggingResponseInterceptor)
    .withCustomUserAgent('sample/happy-birthday/mod10')
    .create();
