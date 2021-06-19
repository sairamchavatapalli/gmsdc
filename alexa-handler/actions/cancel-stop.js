const CancelAndStopHandler = (handlerInput) => {
    const { responseBuilder } = handlerInput
    let speechText = "Thank you for using GMSDC. Have a nice day!";
    if(!handlerInput.hasAplSupport){
        responseBuilder
            .addAudioPlayerClearQueueDirective('CLEAR_ALL')
            .addAudioPlayerStopDirective()
    }
    return responseBuilder
            .speak(speechText)
            .withShouldEndSession(true)
            .getResponse();
}

module.exports = {
    CancelAndStopHandler
}
