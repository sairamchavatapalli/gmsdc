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
            videoID: "getCertified",
            videoUrl: "https://gmsdcsai.s3.amazonaws.com/gmsdcVideos/July+Pre-Certificaiton+Information+Session.mp4"
        }
        aplResponse.buildVideoRes(responseBuilder, data);
        //responseBuilder.reprompt(speechText)
    }
    else{
        speechText = `Playing get certified`
        responseBuilder.addAudioPlayerPlayDirective('REPLACE_ALL', "https://gmsdc.s3.amazonaws.com/audio/Invest+Atlanta+President+and+CEO.mp3", "getCertified", 0, null, { title: "GET CERTIFIED" });
    }
    contexts.unshift(GC.CONTEXTS.GET_CERTIFIED);
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .getResponse()
}

module.exports = { 
    GetCertifiedHandler 
}