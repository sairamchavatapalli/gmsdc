const GC = require('../constants.json');
const aplResponse = require('../apl-response')
const { getValueBySlot, generateDateString } = require('../commonFun');

const playVideo = (handlerInput, video) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let speechText = ''
    let videoList = GC.DATA.VIDEOS;

    let videoFound = videoList.find( item => item.ID === video);
    if(!videoFound) speechText = `Sorry requested video not found. Please try say 'GMSDC TV' to see the list`
    else {
        if(handlerInput.hasAplSupport){
            contexts.unshift(GC.CONTEXTS.VIDEO_DATA)
            let data = {
                title: videoFound.name,
                videoUrl: videoFound.videoUrl,
                videoID: videoFound.ID
            }
            aplResponse.buildVideoRes(responseBuilder, data);
            sessionAttributes.curVideoId = videoFound.ID
        }
        else speechText = `Sorry, device doesn't support to play videos. Please try this on supported devices.`
    }
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const displayVideosList = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = 'Here are the gmsdc videos. Please choose one to play'
    let videoList = GC.DATA.VIDEOS;
    let listItems = []

    videoList.forEach( (item, i) => {
        if(i === videoList.length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;
        listItems.push(
            {
                primaryText: item.name,
                secondaryText: generateDateString(item.date),
                imageSource: item.imgUrl,
                primaryAction: [
                    {
                        "type": "SendEvent",
                        "arguments": [item.ID]
                    }
                ]
            }
        )
    })
    speechText += `Try saying "play ${listItems[0].primaryText}`
    if (handlerInput.hasAplSupport) {
        let data = {
            title: 'GMSDC VIDEOS',
            listItems
        }
        aplResponse.buildGridRes(responseBuilder, data);
        speechText = `Here are the gmsdc videos. Try saying "play ${listItems[0].primaryText}" Or, select a video to play.`
    }
    contexts.unshift(GC.CONTEXTS.VIDEOS_LIST)        
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const handlePreviousNextVideo = (handlerInput, curVideoId, type) => {
    let videoList = GC.DATA.VIDEOS;
    let index = videoList.findIndex( item => item.ID === curVideoId);
    let playVideoIndex = 0
    if(type === 'nextVideo'){
        //IF video is last, direct it to first otherwise increment one to play next
        playVideoIndex = videoList.length-1 === index ? 0 : index + 1
    }
    else if(type === 'previousVideo'){
        //IF video is first, direct it to last otherwise decrement one to play previous
        playVideoIndex = index === 0 ? videoList.length-1 : index - 1
    }
    let playableVideo = videoList[playVideoIndex]
    return playVideo(handlerInput, playableVideo.ID)
}

const GmsdcTvHandler = (handlerInput) => {
    const { requestEnvelope, Alexa } = handlerInput;

    const videoSlot = Alexa.getSlot(requestEnvelope, 'video');
    const video = getValueBySlot(videoSlot);

    if(video) return playVideo(handlerInput, video)
    else return displayVideosList(handlerInput)
}

const PauseVideoHandler = (handlerInput) => {
    return handlerInput.responseBuilder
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
            }) 
            .getResponse();
}

const ResumeVideoHandler = (handlerInput) => {
    return handlerInput.responseBuilder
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
        })
        .getResponse()
}

const NextVideoHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let curContext = contexts[0];

    let curVideoId = sessionAttributes.curVideoId
    let speechText = `Sorry, Threre are no next videos to play. Please say "open main menu" to return back to menu`
    if(curVideoId && curContext === GC.CONTEXTS.VIDEO_DATA) return handlePreviousNextVideo(handlerInput, curVideoId, "nextVideo");
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const PreviousVideoHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let curContext = contexts[0];

    let curVideoId = sessionAttributes.curVideoId
    let speechText = `Sorry, Threre are no previous videos to play. Please say "open main menu" to return back to menu`
    if(curVideoId && curContext === GC.CONTEXTS.VIDEO_DATA) return handlePreviousNextVideo(handlerInput, curVideoId, "previousVideo");
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const StartOverVideoHandler = (handlerInput) => {
    return handlerInput.responseBuilder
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

module.exports = {
    GmsdcTvHandler, displayVideosList, playVideo,
    ResumeVideoHandler, PauseVideoHandler, StartOverVideoHandler,
    NextVideoHandler, PreviousVideoHandler, handlePreviousNextVideo
}

    