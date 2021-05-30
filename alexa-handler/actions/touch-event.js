const TouchHandler = (handlerInput) => {

    const { request } = handlerInput.requestEnvelope;
    let argument = request.arguments[0];

    // Test Simulator is sending JSON while device will send String
    try { argument = JSON.parse(argument); } catch (e) {}

    console.log('Touch event arguments: ' + JSON.stringify(argument));
    
    let speechText = `${argument} touched`

    return handlerInput.responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
}

module.exports = {
    TouchHandler
}