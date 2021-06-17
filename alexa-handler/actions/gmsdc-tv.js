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

const displayVideosList = (handlerInput, curPage) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];
    curPage = curPage ? curPage : 0;
    let vdosPerPage = 7

    let speechText = ''
    let videoList = GC.DATA.VIDEOS;
    let listItems = [];

    videoList.forEach( (item) => {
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
    if (handlerInput.hasAplSupport) {
        let data = {
            title: 'GMSDC VIDEOS',
            listItems
        }
        aplResponse.buildGridRes(responseBuilder, data);
        speechText = `Here are the gmsdc videos. Try saying "play ${listItems[0].primaryText}" Or, select a video to play.`
    }
    else {
        let text = `Here are more audios. `
        if(curPage === 0) speechText = `Well, here are gmsdc audios. `;
        else if(curPage === 1) speechText = `Great, ${text}`;
        else speechText = text

        let startIndex = curPage * vdosPerPage;
        let endIndex = startIndex + 7;
        let slicedVdos = listItems.slice(startIndex, endIndex);
        if(slicedVdos.length < 1){
            speechText = 'Sorry, there are no more audios to play. What else do you want to next'
        }
        else {
            if(slicedVdos.length > 1){
                slicedVdos.forEach( (obj, i) => {
                    if(i === slicedVdos.length - 1) speechText += `and ${obj.primaryText}.`;
                    else speechText += `${obj.primaryText}, `;
                })
            }
            else if(slicedVdos.length === 1) speechText += `${slicedVdos[0].primaryText}, `;
            sessionAttributes.videoListPage = curPage
            let showMoreText = '';
            //show more text if more vidoes are there
            if(listItems.length > endIndex) showMoreText = '. Or, say "show more "to see more audios'
            speechText += ` Try saying "play ${slicedVdos[0].primaryText} to play audio ${showMoreText}`
        }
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

    