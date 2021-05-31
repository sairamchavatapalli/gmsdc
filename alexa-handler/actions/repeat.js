const RepeatHandler = (handlerInput) => {
      const { responseBuilder, attributesManager } = handlerInput
      const sessionAttributes = attributesManager.getSessionAttributes();

      let repeatText = `Ok, ${sessionAttributes.repeatSpeech}` || 'Sorry, there is no text to repeat!'

      let repromptText = "Sorry I did not understand that. Please say it again"

      return responseBuilder
      .speak(repeatText)
      .reprompt(repromptText)
      .getResponse();      
}

module.exports = {
    RepeatHandler
}