const GC = require('../constants.json');
const { playGetCerfified, playGmsdcSpotlight, playMbeSpotlight, PreviousNextGmsdcSpotlight, previousNextCertified, PreviousNextMbeSpotlight } = require('./intents')

const PauseMediaHandler = (handlerInput) => {
    const { responseBuilder } = handlerInput
    if(handlerInput.hasAplSupport){
        return responseBuilder
            .addDirective({
                "type": "Alexa.Presentation.APL.ExecuteCommands",
                "token": "videoplayer",    
                "commands": [
                    {
                        "type": "ControlMedia",
                        "componentId": "videoPlayer",
                        "command": "pause"
                    }
                ]
            }).getResponse();
    }
    else {
        let speechText = `Playback stopped. You can say "main menu" to retrun back to menu`
        return responseBuilder
            .addAudioPlayerStopDirective()
            .speak(speechText)
            .reprompt(`You can say "main menu" to retrun back to menu`)
            .getResponse();
    }
    
}

const ResumeMediaHandler = async (handlerInput) => {
    const { responseBuilder, requestEnvelope } = handlerInput;
    let speechText = `Sorry, I didn't get that can you repeat that again.`
    if(handlerInput.hasAplSupport){
        return responseBuilder
            .addDirective({
                    "type": "Alexa.Presentation.APL.ExecuteCommands",
                    "token": "videoplayer",    
                    "commands": [
                        {
                            "type": "ControlMedia",
                            "componentId": "videoPlayer",
                            "command": "play"
                        },
                        {
                            "type": "showOverlayShortly"
                        }
                    ]
            }).getResponse()
    }
    else {
        let playbackInfo = requestEnvelope.context.AudioPlayer;
        if(playbackInfo && playbackInfo.token) {
            let tokenList = playbackInfo.token.split("_");
            let id = tokenList[0]
            let token = tokenList[1];
            if(id === 'CERTIFIED') return playGetCerfified(handlerInput, token, playbackInfo.offsetInMilliseconds);
            else if(id === 'GMSDCTV') return playGmsdcSpotlight(handlerInput, token, playbackInfo.offsetInMilliseconds);
            else if(id === 'MBE') return playMbeSpotlight(handlerInput, token, playbackInfo.offsetInMilliseconds);
        } 
    }
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const NextMediaHandler = (handlerInput) => {
    let { responseBuilder, attributesManager, requestEnvelope } = handlerInput;
    let speechText = `Sorry, I didn't get that can you repeat that again.`
    if(handlerInput.hasAplSupport){
        let sessionAttributes = attributesManager.getSessionAttributes();
        let contexts = sessionAttributes.contexts || []
        let curContext = contexts[0];

        let curMediaId = sessionAttributes.curMediaId
        if(curMediaId){
            if(curContext === GC.CONTEXTS.GMSDC_SPOTLIGHT_DATA) return PreviousNextGmsdcSpotlight(handlerInput, curMediaId, "nextMedia");
            else if(curContext === GC.CONTEXTS.MBE_MEM) return PreviousNextMbeSpotlight(handlerInput, curMediaId, "nextMedia");
            else if(curContext === GC.CONTEXTS.GET_CERTIFIED) return previousNextCertified(handlerInput, curMediaId, "nextMedia");
        } 
    }
    else {
        let playbackInfo = requestEnvelope.context.AudioPlayer;
        if(playbackInfo && playbackInfo.token) {
            let tokenList = playbackInfo.token.split("_");
            let id = tokenList[0]
            let token = tokenList[1];
            if(id === 'CERTIFIED') return previousNextCertified(handlerInput, token, "nextMedia")
            else if(id === 'GMSDCTV') return PreviousNextGmsdcSpotlight(handlerInput, token, "nextMedia");
            else if(id === 'MBE') return PreviousNextMbeSpotlight(handlerInput, token, "nextMedia");
        } 
    }
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const PreviousMediaHandler = async (handlerInput) => {
    let { responseBuilder, attributesManager, requestEnvelope } = handlerInput;
    let speechText = `Sorry, I didn't get that can you repeat that again.`
    if(handlerInput.hasAplSupport){
        let sessionAttributes = attributesManager.getSessionAttributes();
        let contexts = sessionAttributes.contexts || []
        let curContext = contexts[0];

        let curMediaId = sessionAttributes.curMediaId
        if(curMediaId){
            if(curContext === GC.CONTEXTS.GMSDC_SPOTLIGHT_DATA) return PreviousNextGmsdcSpotlight(handlerInput, curMediaId, "previousMedia");
            else if(curContext === GC.CONTEXTS.MBE_MEM) return PreviousNextMbeSpotlight(handlerInput, curMediaId, "previousMedia");
            else if(curContext === GC.CONTEXTS.GET_CERTIFIED) return previousNextCertified(handlerInput, curMediaId, "previousMedia");
        } 
    }
    else {
        let playbackInfo = requestEnvelope.context.AudioPlayer;
        if(playbackInfo && playbackInfo.token) {
            let tokenList = playbackInfo.token.split("_");
            let id = tokenList[0]
            let token = tokenList[1];
            if(id === 'CERTIFIED')  return previousNextCertified(handlerInput, token, "previousMedia")
            else if(id === 'GMSDCTV') return PreviousNextGmsdcSpotlight(handlerInput, token, "previousMedia");
            else if(id === 'MBE') return PreviousNextMbeSpotlight(handlerInput, token, "previousMedia");
        } 
    }
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const StartOverMediaHandler = async (handlerInput) => {
    const { responseBuilder, requestEnvelope } = handlerInput
    if(handlerInput.hasAplSupport){
        return responseBuilder
            .addDirective({
                "type": "Alexa.Presentation.APL.ExecuteCommands",
                "token": "videoplayer",    
                "commands": [
                    {
                        "type": "ControlMedia",
                        "componentId": "videoPlayer",
                        "command": "rewind"
                    },
                    // On FireTV Stick 4K, "rewind" does not autoplay
                    {
                        "type": "ControlMedia",
                        "componentId": "videoPlayer",
                        "command": "play"
                    },
                    {
                        "type": "showOverlayShortly"
                    }
                ]
            })
            .getResponse()
    }
    else {
        let playbackInfo = requestEnvelope.context.AudioPlayer;
        if(playbackInfo && playbackInfo.token) {
            let tokenList = playbackInfo.token.split("_");
            let id = tokenList[0]
            let token = tokenList[1];
            if(id === 'CERTIFIED') return playGetCerfified(handlerInput, token, 0);
            else if(id === 'GMSDCTV') return playGmsdcSpotlight(handlerInput, token, 0);
            else if(id === 'MBE') return playMbeSpotlight(handlerInput, token, 0);
        } 
    }
}

const AudioPlayerEventHandler = async (handlerInput) => {
    const { requestEnvelope, responseBuilder } = handlerInput
    const audioPlayerEventName = requestEnvelope.request.type.split('.')[1];
    console.log('audioPlayerEventName', audioPlayerEventName)
    switch (audioPlayerEventName) {
    case 'PlaybackStarted':
    case 'PlaybackFinished':
    case 'PlaybackStopped':
    case 'PlaybackNearlyFinished':
        break;
    case 'PlaybackFailed':
        console.log('Playback Failed : %j', requestEnvelope.request.error);
        return;
    default:
        throw new Error('Should never reach here!');
    }
  
      return responseBuilder.getResponse();
}
const PlaybackControllerHandler = (handlerInput) => {
    const { requestEnvelope, responseBuilder } = handlerInput
      const controllerName = requestEnvelope.request.type.split('.')[1];
      console.log('controllerName', controllerName)
      switch (controllerName) {
        case 'PlayCommandIssued': return ResumeMediaHandler(handlerInput)
        case 'NextCommandIssued': return NextMediaHandler(handlerInput)
        case 'PreviousCommandIssued': return PreviousMediaHandler(handlerInput)
        default:
          throw new Error('Should never reach here!');
      }
}

const UnSupportedMediaCommandHandler = (handlerInput) => {
    return handlerInput.responseBuilder
            .speak('Sorry, this skill currently not support this command.')
            .getResponse();
}
  

module.exports = {
    ResumeMediaHandler, PauseMediaHandler, StartOverMediaHandler,
    NextMediaHandler, PreviousMediaHandler,
    AudioPlayerEventHandler, PlaybackControllerHandler, UnSupportedMediaCommandHandler
}
