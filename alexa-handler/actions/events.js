const moment = require('moment-timezone')

const GC = require('../constants.json');
const aplResponse = require('../apl-response')

const { getValueBySlot, getEventsFromBucket, getEventFromLocal } = require('../commonFun');

let monthsList = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const showEventByDateAndMonth = async (handlerInput, month, date) => {
    const { responseBuilder, attributesManager } = handlerInput
    let speechText = '';
    let repromptText = ''
    date = date.length == 1 ? `0${date}` : date
    let sessionAttributes = attributesManager.getSessionAttributes()
    let contexts = sessionAttributes.contexts || []
    let eventsList = await getEventsFromBucket();
    let eventFound = eventsList.find(eventData => eventData.Month === month && eventData.StartDate === date)
    if (eventFound) {
        let eventData = eventFound;
        if (handlerInput.hasAplSupport) {
            let eventUrl = eventData.EventUrl ? `<u>${eventData.EventUrl}</u>` : ""
            let data = {
                // title: eventData.Name,
                bgImg: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/Alexa-Plain-Blue.jpg",
                text: `${eventData.Description}. ${eventUrl}`,
                ssmlText: `${eventData.Speech}. ${eventData.EventUrlPronounce}`,
                hintText: "go back",
                // headerBackButton: true,
                // headerBackButtonCommand: {
                //     "type": "SendEvent",
                //     "arguments": [
                //         "goBack",
                //         eventData.Month
                //     ]
                // }
            }
            aplResponse.buildTextRes(responseBuilder, data)
        }
        else speechText = `${eventData.Speech}. ${eventData.EventUrlPronounce}`
        contexts.unshift(GC.CONTEXTS.EVENT_FOUND)
        sessionAttributes.contexts = contexts
        sessionAttributes.goBackArguments = [eventData.Month]
        repromptText = `Try Say, go back to return back to event list`
    }
    else {
        speechText = `No events exist for provided month and date. `;
        repromptText = `Try say, 'open calendar events on ${month} to see the list`;
        speechText += repromptText
    }
    delete sessionAttributes.eventData

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const showEventByNameAndMonth = async (handlerInput, eventName, month) => {
    const { responseBuilder, attributesManager } = handlerInput
    let sessionAttributes = attributesManager.getSessionAttributes()
    let contexts = sessionAttributes.contexts || []
    let speechText = '';
    let repromptText = ''
    let eventsList = await getEventsFromBucket();
    let curMonth = moment().month();
    let eventFoundList = eventsList.filter(eventData => {
        if (curMonth <= monthsList.indexOf(eventData.Month)) {
            if (month) {
                if (eventData.ID === eventName && eventData.Month === month) return eventData
            }
            else {
                if (eventData.ID === eventName) return eventData
            }
        }
    })
    if (eventFoundList.length > 0) {
        if (eventFoundList.length === 1) {
            let eventData = eventFoundList[0];
            if (handlerInput.hasAplSupport) {
                let eventUrl = eventData.EventUrl ? `<u>${eventData.EventUrl}</u>` : ""
                let data = {
                    // title: eventData.Name,
                    bgImg: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/Alexa-Plain-Blue.jpg",
                    text: `${eventData.Description}. ${eventUrl}`,
                    ssmlText: `${eventData.Speech}. ${eventData.EventUrlPronounce}`,
                    hintText: "go back",
                    // headerBackButton: true,
                    // headerBackButtonCommand: {
                    //     "type": "SendEvent",
                    //     "arguments": [
                    //         "goBack",
                    //         eventData.Month
                    //     ]
                    // }
                }
                aplResponse.buildTextRes(responseBuilder, data)
            }
            else speechText = `${eventData.Speech}. ${eventData.EventUrlPronounce}`
            repromptText = `Try Say go back to return back to event list`
            delete sessionAttributes.eventData
            sessionAttributes.goBackArguments = [eventData.Month]
            contexts.unshift(GC.CONTEXTS.EVENT_FOUND)
        }
        else {
            speechText = `Here are the list of events matched.`;
            let { text, dataList } = getAplEventListData(eventFoundList, true);
            let listItems = dataList
            speechText += text
            repromptText = 'Please Say month to select the event'
            speechText += repromptText;
            if (handlerInput.hasAplSupport) {

                let data = {
                    // title: 'CALENDAR EVENTS',
                    listItems,
                    count: listItems.length
                }
                aplResponse.buildPageRes(responseBuilder, data)
            }
            contexts.unshift(GC.CONTEXTS.EVENT_LIST)
        }
    }
    else {
        speechText = `Sorry, No events matched with that name ${eventName}`;
        repromptText = `Try Say open main menu to return back to main menu`
    }
    sessionAttributes.contexts = contexts
    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const getAplEventListData = (list, addDateToStr) => {
    let text = ''
    let dataList = [];
    let curDate = moment().date();
    let curMonthNo = moment().month();
    let curMonth = monthsList[curMonthNo];
    console.log('curMonth', curMonth)
    list.forEach((item, i) => {
        let checkDate = item.EndDate ? item.EndDate : item.StartDate
        if (!(curMonth === item.Month && checkDate < curDate)) {
            if (i === list.length - 1) text += `and <break time = '0.7s'/> ${item.Name}`;
            else text += `<break time = '0.5s'/> ${item.Name}`;

            if (addDateToStr) {
                if (item.EndDate) text += ` on ${item.StartDate} to ${item.EndDate} ${item.Month}, `
                else text += ` on ${item.StartDate} ${item.Month}, `
            }
            else text += ','

            let month = item.Month.slice(0, 3).toUpperCase();
            let bgImgIndex = i % 6
            dataList.push({
                date: `${month} ${item.StartDate} ${item.EndDate ? 'to' + item.EndDate : ''}`,
                time: item.Time,
                image: item.ImageUrl,
                name: item.Name,
                location: item.Location,
                backgroundImage: GC.EVENTS_BG_IMAGES[bgImgIndex],
                primaryAction: [
                    {
                        "type": "SendEvent",
                        "arguments": [item.ID, item.Month]
                    }
                ]
            })
        }
    })
    return { text, dataList }
}

const showEventForMonth = async (handlerInput, month) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let eventsList = await getEventsFromBucket();
    let foundList = eventsList.filter(data => data.Month === month);
    let speechText = '';
    let repromptText = ''
    let listItems = []
    if (foundList.length > 0) {
        speechText = `Here are the events in ${month}. `
        let { text, dataList } = getAplEventListData(foundList, true);
        listItems = dataList
        speechText += text
    }
    else {
        speechText = 'Sorry, There is no events for the provided month.';
        repromptText = 'Please provide valid month'
    }
    if (handlerInput.hasAplSupport) {

        let data = {
            // title: 'CALENDAR EVENTS',
            listItems,
            count: listItems.length
        }
        aplResponse.buildPageRes(responseBuilder, data)

    }
    repromptText += ' Would you like to know more about the event?'
    speechText += repromptText
    contexts.unshift(GC.CONTEXTS.EVENT_LIST)

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const askForMonth = (handlerInput) => {
    const { attributesManager, responseBuilder } = handlerInput
    let speechText = `For a breakdown of our calendar of events, please specify a month.`;
    let repromptText = 'Please provide a month to see the events'
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    if (handlerInput.hasAplSupport) {
        let curMonthStr = moment().format('MMMM');
        let data = {
            // title: "EVENTS",
            bgImg: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/Alexa-Events-Screen-1.jpg",
            text: speechText,
            hintText: curMonthStr,
            // headerBackButton: true,
            // headerBackButtonCommand: {
            //     "type": "SendEvent",
            //     "arguments": [
            //         "goBack"
            //     ]
            // }
        }
        aplResponse.buildTextRes(responseBuilder, data)
        speechText = ''
    }
    contexts.unshift(GC.CONTEXTS.EVENT_LIST)

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText
    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const EventsHandler = (handlerInput) => {
    const { attributesManager, requestEnvelope, responseBuilder, Alexa } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let eventsData = sessionAttributes.eventData || {}

    let eventSlot = Alexa.getSlot(requestEnvelope, 'eventName');
    let eventName = getValueBySlot(eventSlot) || eventsData.eventName
    let date_number = Alexa.getSlotValue(requestEnvelope, 'date_number');
    let date_ordinal = Alexa.getSlotValue(requestEnvelope, 'date_ordinal');
    let month = Alexa.getSlotValue(requestEnvelope, 'month') || eventsData.month

    let finalDate = date_number || date_ordinal || eventsData.date

    let isPastMonth = false;

    if (eventName) eventsData.eventName = eventName;
    if (finalDate) eventsData.date = finalDate;
    if (month) {
        month = month.toLowerCase()
        let curMonth = moment().month();
        if (curMonth > monthsList.indexOf(month)) isPastMonth = true
        else eventsData.month = month
    }
    sessionAttributes.eventData = eventsData
    attributesManager.setSessionAttributes(sessionAttributes);

    if (isPastMonth) {
        let speechText = `Sorry, We can't process past months. Please provide a valid month`
        return responseBuilder
            .speak(speechText)
            .reprompt(`Please provide valid month`)
            .getResponse()
    }
    else if (eventName || (month && finalDate)) {
        if (eventName) return showEventByNameAndMonth(handlerInput, eventName, month);
        else if (month && finalDate) return showEventByDateAndMonth(handlerInput, month, finalDate)
    }
    else if (month) return showEventForMonth(handlerInput, month)
    else return askForMonth(handlerInput);
}

module.exports = {
    EventsHandler, askForMonth, showEventByNameAndMonth, showEventForMonth
}