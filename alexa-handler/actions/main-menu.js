const { request } = require('express');
const GC = require('../constants.json');
const listTemplateText = require('../templates/list-template-text.json');
const { generateLTDataSource } = require('../data-sources/list-temp-text-ds')

let menuData = {
    title: 'GMSDC MENU',
    list: [ 
        {
            name: 'Get Certified',
            id: 'cert'
        },
        {
            name: 'GMSDC Events',
            id: 'events'
        },
        {
            name: 'GMSDC TV',
            id: 'tv'
        },
        {
            name: 'MBE Spotlight',
            id: 'mbe'
        },
    ]
}
    


const MainMenuHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have <break time = '0.15s'/>`

    let menuLength = menuData.length

    let listItems = []

    menuData.list.forEach( (item, i) => {
        if(i === menuLength - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;
        listItems.push({
            primaryText: item.name,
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
            listItems
        }
        responseBuilder.addDirective({
            type: 'Alexa.Presentation.APL.RenderDocument',
            version: '1.0',
            token: "launchToken",
            document: listTemplateText,
            datasources: generateLTDataSource(data)
        })
    }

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