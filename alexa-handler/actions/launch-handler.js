const moment = require('moment-timezone')

const GC = require('../constants.json')
const aplResponse = require('../apl-response')
const { getEventsFromBucket, getEventFromLocal } = require('../commonFun');

let monthsList = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];


const LaunchHandler = async (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();
    let repromptText;

    let contexts = sessionAttributes.contexts || []

    let text = `Hi, welcome to GMSDC, Georgia’s leading small business development and supplier diversity organization. `
    let eventDataFound = await findEventData()
    if (eventDataFound) {
        repromptText = ` Are you interested in learning more?`
        text += eventDataFound.EventInfo + repromptText
        contexts.unshift(GC.CONTEXTS.SHOW_EVENT);
        sessionAttributes.eventId = eventDataFound.ID
    }
    else {
        contexts.unshift(GC.CONTEXTS.SHOW_MENU);
        repromptText = ' Would you like to hear the menu option?'
        text += repromptText
    }
    if (handlerInput.hasAplSupport) {

        let data = {
            backgroundImage: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/Alexa-Main.jpg",
            // title: "GMSDC",
            image: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/mainImages/GMSDC+White+Logo+(1).png",
            primaryText: text,
            hintText: `show main menu`

        }
        aplResponse.buildBodyRes(responseBuilder, data);
        text = ''
    }

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = text

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(text)
        .reprompt(repromptText)
        .getResponse();
}

const findEventData = async () => {
    let eventsList = await getEventsFromBucket();
    let curDate = moment().date();
    let curMonthNo = moment().month();
    let curMonth = monthsList[curMonthNo];
    let filteredList = []
    eventsList.forEach((item, i) => {
        let checkDate = item.EndDate ? item.EndDate : item.StartDate
        if (!(curMonth === item.Month && checkDate < curDate)) {
            filteredList.push(item)
        }
    })
    let eventFound = filteredList.find(eventData => eventData.EventShownInWelcome ? true : false)
    if (eventFound) return eventFound
    return undefined
}

module.exports = {
    LaunchHandler
}