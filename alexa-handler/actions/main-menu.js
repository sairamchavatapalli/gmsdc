const GC = require('../constants.json');

//const listTemplateText = require('../templates/list-template-text.json');
//const { generateLTDataSource } = require('../data-sources/list-temp-text-ds');

const textListImgTemp = require('../templates/text-list-img-temp.json');
const { generateTLIDataSource } = require('../data-sources/text-list-img-ds')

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
            hintText: 'open calendar to view Calendar of Events',
            listItems,
            count: listItems.length,
            listTitle: `Here are the main menu list. Please choose one`
        }
        responseBuilder.addDirective({
            type: 'Alexa.Presentation.APL.RenderDocument',
            version: '1.0',
            token: "launchToken",
            document: textListImgTemp,
            datasources: generateTLIDataSource(data)
        })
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