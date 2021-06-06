const moment = require('moment-timezone')

const GC = require('../constants.json');
const eventListTemp = require('../templates/event-list-page.json');
const normalTextTemp = require('../templates/normal-text-temp.json')

const { generateEventList } = require('../data-sources/event-list-page');
const { generateNormalText } = require('../data-sources/normal-text-ds');
const { getValueBySlot, getEventsFromBucket, getEventFromLocal } = require('../commonFun');

let monthsList = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const showEventByDateAndMonth = async (handlerInput, month, date ) => {
    const { responseBuilder, attributesManager } = handlerInput
    let speechText = '';
    date = date.length == 1 ? `0${date}`: date
    let sessionAttributes = attributesManager.getSessionAttributes()
    let contexts = sessionAttributes.contexts || []
    let eventsList = await getEventFromLocal();
    let eventFound = eventsList.find( eventData =>  eventData.Month === month && eventData.Date === date)
    if(eventFound) {
        let eventData = eventFound;
        if(handlerInput.hasAplSupport){
            let data = {
                title: eventData.Name,
                bgImg: eventData.ImageUrl,
                "logoUrl": "https://gmsdc.s3.amazonaws.com/InfosmartGMSDC.png",
                "text": eventData.Description,
                "headerBackButtonCommand": {
                    "type": "SendEvent",
                    "arguments": [
                        "goBack",
                        eventData.Month
                    ]
                }
            }
            responseBuilder.addDirective({
                type: 'Alexa.Presentation.APL.RenderDocument',
                version: '1.0',
                token: "launchToken",
                document: normalTextTemp,
                datasources: generateNormalText(data)
            })
        }
        contexts.unshift(GC.CONTEXTS.EVENT_FOUND)
        sessionAttributes.contexts = contexts
        sessionAttributes.goBackArguments = [eventData.Month]
        speechText = `${eventData.Description}`
    }
    else {
        speechText = `No events exist for provided month and date. Try saying 'open calendar events on ${month} to see the list`;
    }
    delete sessionAttributes.eventData
    
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const showEventByNameAndMonth = async (handlerInput, eventName, month) => {
    const { responseBuilder, attributesManager } = handlerInput
    let sessionAttributes = attributesManager.getSessionAttributes()
    let contexts = sessionAttributes.contexts || []
    let speechText = ''
    let eventsList = await getEventFromLocal();
    let curMonth = moment().month();
    let eventFoundList = eventsList.filter( eventData => {
        if(curMonth <= monthsList.indexOf(eventData.Month) ){
            if(month){
                if(eventData.ID === eventName && eventData.Month === month) return eventData
            }
            else {
                if(eventData.ID === eventName) return eventData
            }
        }
    })
    if(eventFoundList.length > 0){
        if(eventFoundList.length === 1){
            let eventData = eventFoundList[0];
            if(handlerInput.hasAplSupport){
                let data = {
                    title: eventData.Name,
                    bgImg: eventData.ImageUrl,
                    "logoUrl": "https://gmsdc.s3.amazonaws.com/InfosmartGMSDC.png",
                    "text": eventData.Description,
                    "headerBackButtonCommand": {
                        "type": "SendEvent",
                        "arguments": [
                            "goBack",
                            eventData.Month
                        ]
                    }
                }
                responseBuilder.addDirective({
                    type: 'Alexa.Presentation.APL.RenderDocument',
                    version: '1.0',
                    token: "launchToken",
                    document: normalTextTemp,
                    datasources: generateNormalText(data)
                })
            }
            speechText = `${eventData.Description}`
            delete sessionAttributes.eventData
            sessionAttributes.goBackArguments = [eventData.Month]
            contexts.unshift(GC.CONTEXTS.EVENT_FOUND)
        }
        else {
            speechText = `Here are the list of events matched.`;
            let { text, dataList } = getAplEventListData(eventFoundList, true);
            let listItems = dataList
            speechText += text
            speechText += 'Please Say month to select the event';
            if(handlerInput.hasAplSupport){
    
                let data = {
                    title: 'CALENDAR EVENTS',
                    listItems,
                    count: listItems.length
                }
                responseBuilder.addDirective({
                    type: 'Alexa.Presentation.APL.RenderDocument',
                    version: '1.0',
                    token: "launchToken",
                    document: eventListTemp,
                    datasources: generateEventList(data)
                })
            }
            contexts.unshift(GC.CONTEXTS.EVENT_LIST)
        }
    }
    else {
        speechText = `Sorry, No events matched with that name ${eventName}`
    }
    sessionAttributes.contexts = contexts
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const filterPastMonth = (eventList) => {
    let curMonth = moment().month();
    console.log('curMonth', curMonth);
    let filteredList = eventList.filter ( data => monthsList[data.month] <= curMonth);
    return filteredList
}

const getAplEventListData = (list, addDateToStr) => {
    let text = ''
    let dataList = []
    list.forEach( (item, i) => {
        if(i === list.length - 1) text += `and <break time = '0.40s'/> ${item.Name}`;
        else text += `<break time = '0.40s'/> ${item.Name}`;
        if(addDateToStr) text += ` on ${item.Date} ${item.Month}, `
        else text += ','
        let month = item.Month.slice(0, 3).toUpperCase()
        dataList.push(
                {
                    day: item.Date,
                    month: month,
                    time: item.Time,
                    image: item.ImageUrl,
                    name: item.Name,
                    location: item.Location,
                    primaryAction: [
                        {
                            "type": "SendEvent",
                            "arguments": [item.ID, item.Month]
                        }
                    ]
                })
    })
    return { text, dataList }
}

const showEventForMonth = async (handlerInput, month) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let eventsList = await getEventFromLocal();
    let foundList = eventsList.filter( data => data.Month === month);
    let speechText = 'Sorry, There is no events for the provided month.'
    let listItems = []
    if(foundList.length > 0 ){
        speechText = `Here are the events in ${month}. `
        let { text, dataList } = getAplEventListData(foundList);
        listItems = dataList
        speechText += text
        speechText += ' Say event name to know more details'
    }
    if(handlerInput.hasAplSupport){
    
        let data = {
            title: 'CALENDAR EVENTS',
            listItems,
            count: listItems.length
        }
        responseBuilder.addDirective({
            type: 'Alexa.Presentation.APL.RenderDocument',
            version: '1.0',
            token: "launchToken",
            document: eventListTemp,
            datasources: generateEventList(data)
        })
    }

    contexts.unshift(GC.CONTEXTS.EVENT_LIST)

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const askForMonth = ( handlerInput ) => {
    let speechText = `For a breakdown of our calendar of events, please specify a month.`;
    return handlerInput.responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const EventsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager, requestEnvelope, Alexa } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let eventsData = sessionAttributes.eventData || {}

    let speechText = ''
    let eventSlot = Alexa.getSlot(requestEnvelope, 'eventName');
    let eventName = getValueBySlot(eventSlot) || eventsData.eventName
    let date_number = Alexa.getSlotValue(requestEnvelope, 'date_number');
    let date_ordinal = Alexa.getSlotValue(requestEnvelope, 'date_ordinal');
    let month = Alexa.getSlotValue(requestEnvelope, 'month') || eventsData.month

    let finalDate = date_number || date_ordinal || eventsData.date

    let isPastMonth = false;

    if(eventName) eventsData.eventName = eventName;
    if(finalDate) eventsData.date = finalDate; 
    if(month){
        month = month.toLowerCase()
        let curMonth = moment().month();
        if(curMonth > monthsList.indexOf(month) ) isPastMonth = true
        else eventsData.month = month
    }
    sessionAttributes.eventData = eventsData
    attributesManager.setSessionAttributes(sessionAttributes);

    if(isPastMonth) speechText = `We can't process past months. Please provide valid month`
    else if(eventName || (month && finalDate) ){
        if(eventName) return showEventByNameAndMonth(handlerInput, eventName, month);
        else if(month && finalDate) return showEventByDateAndMonth(handlerInput, month, finalDate)
    }
    else if(month) return showEventForMonth(handlerInput, month)
    else if(finalDate) speechText = `Please provide the month`
    else return askForMonth(handlerInput);
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    EventsHandler, askForMonth, showEventByNameAndMonth, showEventForMonth
}