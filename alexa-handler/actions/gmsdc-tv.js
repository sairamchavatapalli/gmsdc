const { getValueBySlot } = require('../commonFun');
const GC = require('../constants.json');
const aplResponse = require('../apl-response');

const GmsdcTvHandler = (handlerInput) => {
    const { requestEnvelope, Alexa } = handlerInput;

    const videoSlot = Alexa.getSlot(requestEnvelope, 'video');
    const video = getValueBySlot(videoSlot);

    if (video) return playGmsdcSpotlight(handlerInput, video)
    else return displayMediaList(handlerInput)
}

const displayMediaList = (handlerInput, curPage) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];
    curPage = curPage ? curPage : 0;
    let vdosPerPage = 7

    let speechText = ''
    let mediaList = GC.DATA.GMSDC_SPOTLIGHT;
    let listItems = [];

    mediaList.forEach((item) => {
        listItems.push(
            {
                primaryText: item.name,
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
            // title: 'GMSDC VIDEOS',
            listItems
        }
        aplResponse.buildGridRes(responseBuilder, data);
        speechText = `Here are the gmsdc videos. Try saying "play ${listItems[0].primaryText}" Or, select a video to play.`
    }
    else {
        let text = `Here are more audios. `
        if (curPage === 0) speechText = `Well, here are gmsdc audios. `;
        else if (curPage === 1) speechText = `Great, ${text}`;
        else speechText = text

        let startIndex = curPage * vdosPerPage;
        let endIndex = startIndex + 7;
        let slicedAudios = listItems.slice(startIndex, endIndex);
        if (slicedAudios.length < 1) {
            speechText = 'Sorry, there are no more audios to play. What else do you want to next?'
        }
        else {
            if (slicedAudios.length > 1) {
                slicedAudios.forEach((obj, i) => {
                    if (i === slicedAudios.length - 1) speechText += `and ${obj.primaryText}.`;
                    else speechText += `${obj.primaryText}, `;
                })
            }
            else if (slicedAudios.length === 1) speechText += `${slicedAudios[0].primaryText}, `;
            sessionAttributes.audioListPage = curPage
            let showMoreText = '';
            //show more text if more vidoes are there
            if (listItems.length > endIndex) showMoreText = '. Or, say "show more "to see more audios'
            speechText += ` Try saying "play ${slicedAudios[0].primaryText} to play the audio ${showMoreText}`
        }
    }
    contexts.unshift(GC.CONTEXTS.GMSDC_SPOTLIGHT)
    sessionAttributes.contexts = contexts
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const playGmsdcSpotlight = (handlerInput, media, offsetInMilliseconds = 0) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let speechText = ''
    let mediaList = GC.DATA.GMSDC_SPOTLIGHT;
    let mediaFound = mediaList.find(item => item.ID === media);
    if (!mediaFound) speechText = `Sorry requested media not found. Please try say 'GMSDC TV' to see the play list`
    else {
        if (handlerInput.hasAplSupport) {
            let sessionAttributes = attributesManager.getSessionAttributes();
            let contexts = sessionAttributes.contexts || []
            contexts.unshift(GC.CONTEXTS.GMSDC_SPOTLIGHT_DATA)
            let data = {
                title: mediaFound.name,
                videoUrl: mediaFound.videoUrl,
                videoID: mediaFound.ID
            }
            aplResponse.buildVideoRes(responseBuilder, data);
            sessionAttributes.curMediaId = mediaFound.ID
            sessionAttributes.contexts = contexts
        }
        else if (handlerInput.hasAudioPlayerSupport) {
            speechText = `Playing ${mediaFound.name}`
            let token = `GMSDCTV_${mediaFound.ID}`
            responseBuilder.addAudioPlayerPlayDirective('REPLACE_ALL', mediaFound.audioUrl, token, offsetInMilliseconds, null, { title: mediaFound.name });
        }
        else speechText = `Sorry, device doesn't support to play videos. Please try this on supported devices.`
    }
    let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
    if (!isPlayBackReq) responseBuilder.speak(speechText)
    return responseBuilder.getResponse()
}

const PreviousNextGmsdcSpotlight = (handlerInput, curMediaId, type) => {
    const { responseBuilder } = handlerInput

    let mediaList = GC.DATA.GMSDC_SPOTLIGHT;
    let index = mediaList.findIndex(item => item.ID === curMediaId);
    let mediaIndex = 0, speechText;
    if (type === 'nextMedia') {
        if (mediaList.length - 1 === index) speechText = 'You have reached end of the playlist'
        else mediaIndex = index + 1
    }
    else if (type === 'previousMedia') {
        if (index === 0) speechText = 'You have reached the start of the playlist'
        mediaIndex = index - 1
    }
    else if (type === 'endVideo') {
        speechText = '`You can say "play next video" to play next or say "go back" to return back. What else do you want to next?`'
    }
    if (speechText) {
        if (handlerInput.hasAplSupport) {
            responseBuilder
                .reprompt('What else i can do now?')
        }
        else {
            responseBuilder
                .addAudioPlayerStopDirective()
        }
        let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
        if (!isPlayBackReq) responseBuilder.speak(speechText)
        return responseBuilder
            .getResponse()
    }
    else {
        let mediaData = mediaList[mediaIndex]
        return playGmsdcSpotlight(handlerInput, mediaData.ID)
    }
}


module.exports = {
    GmsdcTvHandler,
    displayMediaList,
    playGmsdcSpotlight,
    PreviousNextGmsdcSpotlight
}

