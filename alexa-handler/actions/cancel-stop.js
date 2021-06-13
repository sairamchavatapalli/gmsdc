const CancelAndStopHandler = (handlerInput) => {
    let speechText = "Thank you for using GMSDC. Have a nice day!";
    return handlerInput.responseBuilder
        .speak(speechText)
        .withShouldEndSession(true)
        .getResponse();
}

module.exports = {
    CancelAndStopHandler
}
