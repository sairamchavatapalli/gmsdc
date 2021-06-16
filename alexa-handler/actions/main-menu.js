const GC = require('../constants.json');
const aplResponse = require('../apl-response')

const MainMenuHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have <break time = '0.15s'/>`;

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

    speechText += ' Which one would you like know?'

    if(handlerInput.hasAplSupport){

        let data = {
            title: menuData.title,
            hintText: '"open calendar" to see Calendar of Events',
            backgroundImage : "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/mainMenuBG.jpg",
            listItems,
            count: listItems.length,
            listTitle: `Please find the main menu list. Pick one to go further.`
        }
        aplResponse.buildListRes(responseBuilder, data)
    }
    else {
        responseBuilder
            .speak(speechText)
    }

    contexts.unshift(GC.CONTEXTS.MENU_ITEM);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    MainMenuHandler
}