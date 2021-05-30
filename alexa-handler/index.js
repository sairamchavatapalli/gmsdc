const Alexa = require('ask-sdk-core');
const { ExpressAdapter } = require('ask-sdk-express-adapter');

const interceptors = require('./interceptors');
const actionMap = require('./action-mapper');
const GC = require('./constants.json')
const bodyTemp2LeftImgDoc = require('./templates/body-template2-leftImg.json');
const generateBT2LIDataSource = require('./data-sources/body-temp2-leftImg-ds')


const LaunchRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === "LaunchRequest";
    },
    handle(handlerInput) {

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
                document: bodyTemp2LeftImgDoc,
                datasources: generateBT2LIDataSource(data)
            })
        }

        contexts.unshift(GC.CONTEXTS.SHOW_MENU);

        sessionAttributes.contexts = contexts

        attributesManager.setSessionAttributes(sessionAttributes)

        return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse();
    }
}

const IntentRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
    },
    handle(handlerInput) {
        let intent = Alexa.getIntentName(handlerInput.requestEnvelope)
        let action = actionMap.get(intent);
        return action(handlerInput)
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
        let request = handlerInput.requestEnvelope.request;
        console.log(`~~~~ Session ended REASON: ${request.reason} ERROR ${request.error} MESSAGE: ${request.error && request.error.message || ''} `);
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
        console.log(`~~~~ Error handled: ${error}`);

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

const skill = Alexa.SkillBuilders.custom()
    .addRequestHandlers(
        LaunchRequestHandler,
        IntentRequestHandler,
        SessionEndedRequestHandler)
    .addErrorHandlers(
        ErrorHandler)
    .addRequestInterceptors(
        interceptors.LoggingRequestInterceptor,
        interceptors.LocalisationRequestInterceptor,
        interceptors.hasAplSupportInterceptor)
    .addResponseInterceptors(
        interceptors.LoggingResponseInterceptor)
    .create();
const adapter = new ExpressAdapter(skill, false, false);

module.exports = adapter

//let skill;	

// exports.handler = async function (event, context) {

//   if (!skill) {
//     skill = Alexa.SkillBuilders.custom()
// 			.addRequestHandlers(
// 					LaunchRequestHandler,
// 					IntentRequestHandler,
// 					SessionEndedRequestHandler)
// 			.addErrorHandlers(
// 					ErrorHandler)
// 			.addRequestInterceptors(
// 					interceptors.LoggingRequestInterceptor,
// 					interceptors.LocalisationRequestInterceptor,
// 					interceptors.hasAplSupportInterceptor)
// 			.addResponseInterceptors(
// 					interceptors.LoggingResponseInterceptor)
//       .create();
//   }

//   const response = await skill.invoke(event.body, context);
//   console.log(`RESPONSE++++${JSON.stringify(response)}`);

//   return response;
// };


// module.exports.handler = Alexa.SkillBuilders.custom()
//     .addRequestHandlers(
//         LaunchRequestHandler,
//         IntentRequestHandler,
//         SessionEndedRequestHandler)
//     .addErrorHandlers(
//         ErrorHandler)
//     .addRequestInterceptors(
//         interceptors.LoggingRequestInterceptor,
//         // interceptors.LocalisationRequestInterceptor,
//         interceptors.hasAplSupportInterceptor)
//     .addResponseInterceptors(
//         interceptors.LoggingResponseInterceptor)
//     .lambda()
