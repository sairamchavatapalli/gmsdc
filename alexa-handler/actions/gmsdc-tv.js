const GC = require('../constants.json');
const aplResponse = require('../apl-response')
const { getValueBySlot } = require('../commonFun')





const TellAboutHandler = (handlerInput) => {
    const { responseBuilder,  requestEnvelope, Alexa } = handlerInput;

    const videoSlot = Alexa.getSlot(requestEnvelope, 'video');
    const video = getValueBySlot(videoSlot);
    if(video){

    }
    else {
        let videoList = GC.DATA.VIDEOS;
        
    }
    
}

module.exports = {
    TellAboutHandler
}

    