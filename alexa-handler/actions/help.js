const HelpIntentHandler = (handlerInput) => {
    var speakOutput='';
    let token = "";
    const attributes = handlerInput.attributesManager.getSessionAttributes();
    if(!EventsHandler.supportsAPL(handlerInput)){
        token = attributes.currentPage;
    }else{
        token = handlerInput.requestEnvelope.context['Alexa.Presentation.APL'].token;
    }
    if(token == 'launchToken'){
        speakOutput = 'The GMSDC Alexa skill gives you the latest update and the events happening with GMSDC \
        you can select any one of the option from the main menu, for Example to open Events Calendar \
        Just say "Alexa open Calendar" \
        You can say "go back" from any screen to go back to the previous screen or say "Main menu" to go to the GMSDC Home page'
    }
    else if(token == 'monthsToken'){
        speakOutput = 'Select a Month from the menu to view the events happening on that month. For Example \
        you can say "January" to view the events on January'
    }
    else if(token == 'eventsToken'){
        speakOutput = 'These are the events scheduled for the selected Month.To know more about an event \
                        you can say the event name. For example - say "New MBE Orientation" or to view the events on a particular day \
                        say "whats on the 7th" or just say "go back" to go to the previous menu'
    }else if(token == 'eventsDescriptionToken'){
        speakOutput = 'You are at the Event Information page. You can say "go back" to go to the previous menu'
    }else if(token == 'videoToken'){
        speakOutput = 'You can watch any of the GMSDC videos from the menu, To play a video Just say \
                        "Play Crystal King"'
    }else if(token == 'questionListToken'){
        speakOutput='These are the Frequently asked questions for the certification. You can ask any question from the menu to know more \
                        For example just say "How long does the certification process take" or say "Go back" to go to previous menu';
    }else if(token == 'answerToken'){
        speakOutput='you are at the Certification Information Screen, You can say read again or go back';
    }else if(token == 'MBENamesToken'){
        speakOutput = 'You are here at the MBE Spotlight, Select an option from the main menu to know more about the company. \
                        For Example you can say "Infosmart" to know more about Infosmart technologies'
    }else if(token == 'MBEToken'){
        speakOutput = 'You are here at the company information screen. You can say "Go back" to go to the previous menu'
    }else{
        speakOutput = 'I can help with you with specific questions for example ask, "Alexa, what can i say" ?'
    }

    attributes.yesStatus = "false";
    attributes.repeatSpeech = speakOutput;
    handlerInput.attributesManager.setSessionAttributes(attributes);
            
    console.log('Token on HelpIntent= '+token);
    return handlerInput.responseBuilder
        .speak(speakOutput)
        .reprompt(speakOutput)
        .getResponse();
}
