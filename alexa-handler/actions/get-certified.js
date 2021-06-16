const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const GetCertifiedHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput
    let sessionAttributes = attributesManager.getSessionAttributes()
    let contexts = sessionAttributes.contexts || []

    let speechText = `Here is the certification process video`;

    if(handlerInput.hasAplSupport){
        let data = {
            title: "GET CERTIFIED",
            videoUrl: "https://gmsdcsai.s3.amazonaws.com/gmsdcVideos/July+Pre-Certificaiton+Information+Session.mp4"
        }
        aplResponse.buildVideoRes(responseBuilder, data);
    }
    else speechText = `Sorry, device doesn't support to play videos. Please try this on supported devices.`
    contexts.unshift(GC.CONTEXTS.GET_CERTIFIED);
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

module.exports = { 
    GetCertifiedHandler 
}