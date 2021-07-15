const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const GetCertifiedHandler = (handlerInput) => {
    return playGetCerfified(handlerInput)
}

const playGetCerfified = (handlerInput, curMediaId, offsetInMilliseconds = 0) => {
    const { responseBuilder, attributesManager } = handlerInput

    let speechText = ``;
    let data = {
        title: "GET CERTIFIED",
        videoID: "getCertified",
        videoUrl: "https://gmsdcsai.s3.amazonaws.com/gmsdcVideos/Certification.mp4",
        audioUrl: "https://gmsdc.s3.amazonaws.com/audio/Invest+Atlanta+President+and+CEO.mp3"
    }
    if(handlerInput.hasAplSupport){
        let sessionAttributes = attributesManager.getSessionAttributes()
        let contexts = sessionAttributes.contexts || []
        aplResponse.buildVideoRes(responseBuilder, data);
        speechText = `Here is the certification process video`;
        contexts.unshift(GC.CONTEXTS.GET_CERTIFIED);
        sessionAttributes.contexts = contexts
    }
    else if(handlerInput.hasAudioPlayerSupport){
        speechText = `Playing get certification`;
        let token = `CERTIFIED_${data.videoID}`
        responseBuilder.addAudioPlayerPlayDirective('REPLACE_ALL', data.audioUrl, token, offsetInMilliseconds, null, { title: data.title});
    }
    else speechText = `Sorry, device doesn't support to play media. Please try this on supported devices.`

    let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
    if(!isPlayBackReq) responseBuilder.speak(speechText)
    return responseBuilder.getResponse()
}

const previousNextCertified = (handlerInput, curMediaId, type) => {
    const { responseBuilder } = handlerInput
    let speechText = `Sorry, Threre are no certification media to play. Please say "open main menu" to return back to menu`
    if(type === 'nextMedia'){
        speechText = `Sorry, Threre are no next media to play. Please say "open main menu" to return back to menu`
    }
    else if(type === 'previousMedia'){
        speechText = `Sorry, Threre are no previous media to play. Please say "open main menu" to return back to menu`
    }
    else if(type === 'endVideo'){
        speechText = `Try say "go back" to return back to main menu. What else do you want to next?`
    }
    if(handlerInput.hasAudioPlayerSupport) responseBuilder.addAudioPlayerStopDirective();
    let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
    if(!isPlayBackReq) responseBuilder.speak(speechText)
    return responseBuilder
        .getResponse()
}

module.exports = { 
    GetCertifiedHandler,
    playGetCerfified,
    previousNextCertified
}