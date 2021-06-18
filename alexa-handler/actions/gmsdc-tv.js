const { getValueBySlot } = require('../commonFun');
const { playMedia, displayMediaList } = require('./media-helper')

const GmsdcTvHandler = (handlerInput) => {
    const { requestEnvelope, Alexa } = handlerInput;

    const videoSlot = Alexa.getSlot(requestEnvelope, 'video');
    const video = getValueBySlot(videoSlot);

    if(video) return playMedia(handlerInput, video)
    else return displayMediaList(handlerInput)
}



module.exports = {
    GmsdcTvHandler
}

    