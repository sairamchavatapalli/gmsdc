const CancelAndStopHandler = (handlerInput) => {
    const speakOutput = "Thank you for using GMSDC. Have a nice day!";

    if(!EventsHandler.supportsAPL(handlerInput)){
        handlerInput.responseBuilder
        .addAudioPlayerClearQueueDirective('CLEAR_ALL')
        .addAudioPlayerStopDirective();
    }

    return handlerInput.responseBuilder
        .speak(speakOutput)
        .withShouldEndSession(true)
        .getResponse();
}

module.exports = {
    CancelAndStopHandler
}
