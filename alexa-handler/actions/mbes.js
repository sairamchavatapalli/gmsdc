const GC = require('../constants.json');
const listTemplateText = require('../templates/list-template-text.json');
const bodyTemp2Doc = require('../templates/body-template2-leftImg.json');
const generateBT2DataSource = require('../data-sources/body-temp2-leftImg-ds')
// const { generateLTDataSource } = require('../data-sources/list-temp-text-ds')
// const { generateLTDataSource } = require('../templates/text-list-img-temp.json');

const textListImgTemp = require('../templates/text-list-img-temp.json');
const { generateTLIDataSource } = require('../data-sources/text-list-img-ds')


//logo
//https://gmsdcsai.s3.amazonaws.com/mbeImages/GMSDC_LOGO.png


const displayMbeList = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, Here is the list of companies,. <break time = '0.15s'/>`;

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
            hintText: `Tell me about infosmart`,
            headerBackButton: true,
            listItems,
            count: listItems.length,
            headerBackButton: true,
            listTitle: `Here is the MBEs list. Please choose one`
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
                backgroundImage: "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/detail/DetailListBackground_Dark.png",
                title: mbeMemData.name,
                headerBackButton: true,
                image: mbeMemData.image,
                primaryText: mbeMemData.speechText,
                hintText: '"go back" to return back'
            }
            responseBuilder.addDirective({
                type: 'Alexa.Presentation.APL.RenderDocument',
                version: '1.0',
                token: "launchToken",
                document: bodyTemp2Doc,
                datasources: generateBT2DataSource(data)
            })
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

const getValueBySlot = (slot) => {
    let value = slot.resolutions && slot.resolutions.resolutionsPerAuthority && 
                slot.resolutions.resolutionsPerAuthority[0] && slot.resolutions.resolutionsPerAuthority[0].values
                && slot.resolutions.resolutionsPerAuthority[0].values[0] && slot.resolutions.resolutionsPerAuthority[0].values[0].value
                && slot.resolutions.resolutionsPerAuthority[0].values[0].value.name
    return value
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

    