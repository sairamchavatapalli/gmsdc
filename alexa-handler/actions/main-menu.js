const GC = require('../constants.json')

let mainMenuData = [
    {
        title: 'Get Certified'
    },
    {
        title: 'GMSDC Events'
    },
    {
        title: 'GMSDC TV'
    },
    {
        title: 'MBE Spotlight'
    },
]


const MainMenuHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have <break time = '0.15s'/>`

    let menuLength = mainMenuData.length

    mainMenuData.forEach( (item, i) => {
        if(i === menuLength - 1) speechText += `and ${item.title}.`;
        else speechText += `${item.title}, `;
    })

    speechText += ' Which one would you like know?'

    //let speechText = "calendar of events, gmsdc tv, mbe spotlight and";
    // if(handlerInput.hasAplSupport){
    //     responseBuilder.
    // }

    contexts.unshift(GC.CONTEXTS.MENU_ITEM);

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    MainMenuHandler
}