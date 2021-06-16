const GC = require('../constants.json');
const aplResponse = require('../apl-response')
const { getValueBySlot } = require('../commonFun')

const displayMbeList = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, Here are the list of companies,. <break time = '0.15s'/>`;

    let mbesData = GC.DATA.MBESDATA;

    let length = mbesData.list.length

    let listItems = []

    mbesData.list.forEach( (item, i) => {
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

    speechText += ' Say company name to know more details'

    if(handlerInput.hasAplSupport){

        let data = {
            title: mbesData.title,
            backgroundImage : "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/mbeListBG.jpg",
            hintText: `Tell me about infosmart`,
            listItems,
            count: listItems.length,
            headerBackButton: true,
            listTitle: `Here are the list of MBE's. Please select the one to know more about!`
        }
        aplResponse.buildListRes(responseBuilder, data)
    }
    else {
        responseBuilder
            .speak(speechText)
    }

    contexts.unshift(GC.CONTEXTS.MBE_MENU);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .reprompt(speechText)
            .getResponse()

}

const displayMbeMember = (handlerInput, mbeName) => {

    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let mbesData = GC.DATA.MBESDATA;
    let mbeMemData = mbesData.list.find( item => item.id === mbeName);
    let speechText = ''
    if(!mbeMemData) speechText = `Sorry, unable to get mbe with that name . You can say view mbes to see all mbes`;
    else {
        speechText = mbeMemData.speechText
        if (handlerInput.hasAplSupport) {
            let data = {
                backgroundImage: "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/backGroundImages/mbeDataBG.jpg",
                title: mbeMemData.name,
                headerBackButton: true,
                image: mbeMemData.image,
                primaryText: mbeMemData.speechText,
                hintText: '"go back" to return back to mbe list'
            }
            aplResponse.buildBodyRes(responseBuilder, data)
        }
        else{
            responseBuilder
                .speak(speechText)
        } 
    }

    contexts.unshift(GC.CONTEXTS.MBE_MEM);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .reprompt(speechText)
            .getResponse()
}

const TellAboutHandler = (handlerInput) => {

    const { responseBuilder, attributesManager, requestEnvelope, Alexa } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();

    const infoTypeSlot = Alexa.getSlot(requestEnvelope, 'infoType');
    const infoType = getValueBySlot(infoTypeSlot)
    const mbeNameSlot = Alexa.getSlot(requestEnvelope, 'mbeName');
    const mbeName = getValueBySlot(mbeNameSlot)

    let speechText = `Sorry, I didn't get that can you repeat it again!`
    if(mbeName) return displayMbeMember(handlerInput, mbeName)
    else if(infoType){
        if(infoType === "mbe") return displayMbeList(handlerInput)
    }

    sessionAttributes.repeatSpeech = speechText

    return responseBuilder
            .speak(speechText)
            .reprompt(handlerInput.t('REPROMPT_MSG'))
            .getResponse()
}

module.exports = {
    TellAboutHandler,
    displayMbeMember,
    displayMbeList
}

    