const GC = require('../constants.json');
const aplResponse = require('../apl-response')
const { getValueBySlot } = require('../commonFun')

const displayMbeList = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Okay, Here are the list of companies,. <break time = '0.15s'/>`;
    let repromptText = ' Say company name to know more details'

    let mbesData = GC.DATA.MBESDATA;

    let length = mbesData.list.length

    let listItems = []

    mbesData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;
        listItems.push({
            ordinalNumber: i+1,
            primaryText: "<speak>"+item.name+"</speak>",
            primaryAction: [
                {
                    "type": "SendEvent",
                    "arguments": [item.id]
                }
            ]
        })
    })

    speechText += repromptText

    if(handlerInput.hasAplSupport){

        let data = {
            // title: mbesData.title,
            backgroundImage : "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/mbeListBG.jpg",
            hintText: `Tell me about infosmart`,
            listItems,
            count: listItems.length,
            // headerBackButton: true,
            listTitle: `Here are the list of MBE's. Please select the one to know more about!`
        }
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ""
    }

    contexts.unshift(GC.CONTEXTS.MBE_MENU);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()

}

const playMbeSpotlight = (handlerInput, mbeName, offsetInMilliseconds) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let mbesData = GC.DATA.MBESDATA;
    let mbeMemData = mbesData.list.find( item => item.id === mbeName);
    let speechText = ''
    if(!mbeMemData) speechText = `Sorry, unable to get mbe with that name. You can say show mbes to see all mbes`;
    else {
        if(handlerInput.hasAplSupport){
            let sessionAttributes = attributesManager.getSessionAttributes();
            let contexts = sessionAttributes.contexts || []
            contexts.unshift(GC.CONTEXTS.MBE_MEM);
            speechText = `Playing ${mbeMemData.name}`
            let data = {
                // title: mbeMemData.name,
                videoID: mbeMemData.id,
                videoUrl: mbeMemData.videoUrl
            }
            aplResponse.buildVideoRes(responseBuilder, data);

            sessionAttributes.curMediaId = mbeMemData.id
            sessionAttributes.contexts = contexts
            sessionAttributes.repeatSpeech = speechText
        
        }
        else if(handlerInput.hasAudioPlayerSupport){
            speechText = `Playing ${mbeMemData.name}`
            let token = `MBE_${mbeMemData.id}`
            responseBuilder.addAudioPlayerPlayDirective('REPLACE_ALL', mbeMemData.audioUrl, token, offsetInMilliseconds, null, { title: mbeMemData.name });
        }
        else speechText = `Sorry, device doesn't support to play videos. Please try this on supported devices.`
    }

    let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
    if(!isPlayBackReq) responseBuilder.speak(speechText)
    return responseBuilder.getResponse()
}

const PreviousNextMbeSpotlight = (handlerInput, curMediaId, type) => {
    const { responseBuilder } = handlerInput

    let mediaList = GC.DATA.MBESDATA.list;
    let index = mediaList.findIndex( item => item.id === curMediaId);
    let mediaIndex = 0, speechText;
    if(type === 'nextMedia'){
        if(mediaList.length-1 === index ) speechText = 'You have reached end of the playlist'
        else mediaIndex = index + 1
    }
    else if(type === 'previousMedia'){
        if(index === 0) speechText = 'You have reached the start of the playlist'
        mediaIndex = index - 1
    }
    else if(type === 'endVideo'){
        speechText = '`You can say "play next video" to play next or say "go back" to return back. What else do you want to next?`'
    }
    if(speechText){
        if(handlerInput.hasAplSupport){
            responseBuilder
                .reprompt('What else i can do now?')
        }
        else {
            responseBuilder
                .addAudioPlayerStopDirective()
        }
        let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
        if(!isPlayBackReq) responseBuilder.speak(speechText)
        return responseBuilder
                .getResponse()
    }
    else {
        let mediaData = mediaList[mediaIndex]
        return playMbeSpotlight(handlerInput, mediaData.id)
    }
}

const TellAboutHandler = (handlerInput) => {

    const { responseBuilder, attributesManager, requestEnvelope, Alexa } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();

    const infoTypeSlot = Alexa.getSlot(requestEnvelope, 'infoType');
    const infoType = getValueBySlot(infoTypeSlot)
    const mbeNameSlot = Alexa.getSlot(requestEnvelope, 'mbeName');
    const mbeName = getValueBySlot(mbeNameSlot)

    let speechText = `Sorry, I didn't get that can you repeat it again!`
    if(mbeName) return playMbeSpotlight(handlerInput, mbeName)
    else if(infoType){
        if(infoType === "mbe") return displayMbeList(handlerInput)
    }

    sessionAttributes.repeatSpeech = speechText

    return responseBuilder
            .speak(speechText)
            .reprompt(handlerInput.t('REPROMPT_MSG'))
            .getResponse()
}

module.exports = {
    TellAboutHandler,
    playMbeSpotlight,
    PreviousNextMbeSpotlight,
    displayMbeList
}

    