const GC = require('../constants.json');
const aplResponse = require('../apl-response')

const MainMenuHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have <break time = '0.15s'/>`;
    let repromptText = ` Which one would you like to explore?`

    let menuData = GC.DATA.MENU_DATA

    let length = menuData.list.length

    let listItems = []

    menuData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            ordinalNumber: i+1,
            primaryText: "<speak>"+item.name+"</speak>",
            primaryAction: [
                {
                    "type": "SendEvent",
                    "arguments": [item.id]
                }
            ]
        })
    })

    speechText += repromptText

    if(handlerInput.hasAplSupport){

        let data = {
            title: menuData.title,
            hintText: '"open calendar" to see Calendar of Events',
            backgroundImage : "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/Alexa-Main.jpg",
            listItems,
            count: listItems.length,
            listTitle: `Here are the menu options. Please select one to go further.`
        }
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ""
    }

    contexts.unshift(GC.CONTEXTS.MENU_ITEM);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()

}

module.exports = {
    MainMenuHandler
}