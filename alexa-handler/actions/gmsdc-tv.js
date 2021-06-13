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
            aplResponse.buildVideoRes(responseBuilder, data)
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

    let speechText = 'Here are the gmsdc videos.'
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
        speechText = `Here are the gmsdc videos. Try saying "play ${listItems[0].primaryText}" Or select a video to play.`
    }
    contexts.unshift(GC.CONTEXTS.VIDEOS_LIST)        
    sessionAttributes.contexts = contexts
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const GmsdcTvHandler = (handlerInput) => {
    const { requestEnvelope, Alexa } = handlerInput;

    const videoSlot = Alexa.getSlot(requestEnvelope, 'video');
    const video = getValueBySlot(videoSlot);

    if(video) return playVideo(handlerInput, video)
    else return displayVideosList(handlerInput)
}

module.exports = {
    GmsdcTvHandler, displayVideosList, playVideo
}

    