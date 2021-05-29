const RepeatHandler = (handlerInput) => {
      const attributes = handlerInput.attributesManager.getSessionAttributes();
      if(attributes.yesStatus == "true"){
        return YesHandler.handle(handlerInput);
      }
      let repeatText = attributes.repeatSpeech;
      let repromptText = "Sorry I did not understand that. Please say again"
      handlerInput.attributesManager.setSessionAttributes(attributes);

      return handlerInput.responseBuilder
      .speak(repeatText)
      .reprompt(repromptText)
      .getResponse();      
}

module.exports = {
    RepeatHandler
}