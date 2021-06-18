const GC = require('../constants.json');
const aplResponse = require('../apl-response');
const { generateDateString } = require('../commonFun');

const playMedia = (handlerInput, media) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let speechText = ''
    let mediaList = GC.DATA.MEDIA_LIST;

    let mediaFound = mediaList.find( item => item.ID === media);
    if(!mediaFound) speechText = `Sorry requested media not found. Please try say 'GMSDC TV' to see the play list`
    else {
        if(handlerInput.hasAplSupport){
            contexts.unshift(GC.CONTEXTS.MEDIA_DATA)
            let data = {
                title: mediaFound.name,
                videoUrl: mediaFound.videoUrl,
                videoID: mediaFound.ID
            }
            aplResponse.buildVideoRes(responseBuilder, data);
        }
        else speechText = `Sorry, device doesn't support to play videos. Please try this on supported devices.`
        sessionAttributes.curMediaId = mediaFound.ID
    }
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const displayMediaList = (handlerInput, curPage) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];
    curPage = curPage ? curPage : 0;
    let vdosPerPage = 7

    let speechText = ''
    let mediaList = GC.DATA.MEDIA_LIST;
    let listItems = [];

    mediaList.forEach( (item) => {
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
        let slicedAudios = listItems.slice(startIndex, endIndex);
        if(slicedAudios.length < 1){
            speechText = 'Sorry, there are no more audios to play. What else do you want to next?'
        }
        else {
            if(slicedAudios.length > 1){
                slicedAudios.forEach( (obj, i) => {
                    if(i === slicedAudios.length - 1) speechText += `and ${obj.primaryText}.`;
                    else speechText += `${obj.primaryText}, `;
                })
            }
            else if(slicedAudios.length === 1) speechText += `${slicedAudios[0].primaryText}, `;
            sessionAttributes.audioListPage = curPage
            let showMoreText = '';
            //show more text if more vidoes are there
            if(listItems.length > endIndex) showMoreText = '. Or, say "show more "to see more audios'
            speechText += ` Try saying "play ${slicedAudios[0].primaryText} to play audio ${showMoreText}`
        }
    }
    contexts.unshift(GC.CONTEXTS.MEDIA_LIST)        
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const handlePreviousNextMedia = (handlerInput, curMediaId, type) => {
    let mediaList = GC.DATA.MEDIA_LIST;
    let index = mediaList.findIndex( item => item.ID === curMediaId);
    let mediaIndex = 0, speechText;
    if(type === 'nextMedia'){
        if(mediaList.length-1 === index ) speechText = 'You have reached end of the playlist. What can I do now?'
        else mediaIndex = index + 1
    }
    else if(type === 'previousMedia'){
        if(index === 0) speechText = 'You have reached the start of the playlist. What can I do now?'
        mediaIndex = index - 1
    }
    if(speechText){
        return handlerInput.responseBuilder
            .speak(speechText)
            .reprompt('What else i can do now?')
            .getResponse();
    }
    else {
        let mediaData = mediaList[mediaIndex]
        return playMedia(handlerInput, mediaData.ID)
    }
}

const PauseMediaHandler = (handlerInput) => {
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

const ResumeMediaHandler = (handlerInput) => {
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

const NextMediaHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let curContext = contexts[0];

    let curMediaId = sessionAttributes.curMediaId
    let speechText = `Sorry, Threre are no next media to play. Please say "open main menu" to return back to menu`
    if(curMediaId && curContext === GC.CONTEXTS.MEDIA_DATA) return handlePreviousNextMedia(handlerInput, curMediaId, "nextMedia");
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const PreviousMediaHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let curContext = contexts[0];

    let curMediaId = sessionAttributes.curMediaId
    let speechText = `Sorry, Threre are no previous media to play. Please say "open main menu" to return back to menu`
    if(curMediaId && curContext === GC.CONTEXTS.MEDIA_DATA) return handlePreviousNextMedia(handlerInput, curMediaId, "previousMedia");
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const StartOverMediaHandler = (handlerInput) => {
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
    displayMediaList, playMedia,
    ResumeMediaHandler, PauseMediaHandler, StartOverMediaHandler,
    NextMediaHandler, PreviousMediaHandler, handlePreviousNextMedia
}

