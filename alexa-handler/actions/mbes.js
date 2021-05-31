const GC = require('../constants.json');
const listTemplateText = require('../templates/list-template-text.json');
const bodyTemp2Doc = require('../templates/body-template2-leftImg.json');
const generateBT2DataSource = require('../data-sources/body-temp2-leftImg-ds')
const { generateLTDataSource } = require('../data-sources/list-temp-text-ds')

const mbesData = {
    title: "MBES",
    list: [
        {
            "name": "InfoSmart Technologies Inc.",
            "id": "infoSmart",
            "possibleUtterance": "InfoSmart",
            "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/IST_logo2.png",
            "speechText": "InfoSmart Technologies is a strategic distinguished IT Services consulting, staffing and technology services company headquartered in Atlanta. It is a global information technology firm providing software solutions for corporations of all sizes in various industries. With 18+ years of IT expertise."
        },
        {
            "name": "Georgia's Own",
            "id": "georgia",
            "possibleUtterance": "Georgias Own",
            "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/georgia+own2.jpg",
            "speechText": "We would like to introduce Georgia's Own, a digital collection of minority business owners who represent the best of what Georgia has to offer. These companies span multiple industries from manufacturing and transportation to retail and technology.",
            },
        {
             "name": "Six Consulting",
             "id": "sixConsulting",
             "possibleUtterance": "6 Consulting",
             "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/sixConsulting.png",
             "speechText": "Six Consulting is a Salesforce Consulting firm and Salesforce Silver Partner headquartered in Atlanta. Our motto is to reshape Salesforce to work in your world. We design and build solutions that helps our clients with a better employee and customer engagement utilizing Salesforce. Our work has won the respect of clients as well as several awards. Some of our clients includes WestRock, Emory Healthcare, Benjamin Moore, City of Dallas, HNTB and Carnival Corporation amongst other.",
             },
        {
             "name": "Pyramid",
             "id": "pyramid",
             "possibleUtterance": "Pyramid",
             "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/pyramid.jpg",
             "speechText": "Pyramid Consulting is global staffing and enterprise solutions company with 14 US offices and locations throughout Canada, UK, EU, and Asia. Our mission is to enable our clients to become more agile and competitive through the innovative use of technology, process and people.",
             },
        {
             "name": "ACS Group",
             "id": "acs",
             "possibleUtterance": "A. C. S. Group",
             "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/acs.png",
             "speechText": "(ACS) is a global IT consulting firm based in Duluth, Georgia whose clients includes Fortune 1000 companies and the mid-market. In a span of 20 years, The ACS team encompasses more than 15,000 employees and consultants in 9 countries.",
             },
        {
             "name": "Atlanta Life",
             "id": "atlanta",
             "possibleUtterance": "Atlanta Life",
             "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/atlanta1.jpg",
             "speechText": "Atlanta Life is a distinguished insurance services provider located in the heart of Atlanta, in the One Ninety One Peachtree Tower. Our mission is to build upon a century of exceptional service as a trusted advisor by partnering with clients to reach their financial goals through thought leadership, customized solutions, and unparalleled execution.",
             },
        {
             "name": "V Dart",
             "id": "vdart",
             "possibleUtterance": "Vdart",
             "image": "https://gmsdcsai.s3.amazonaws.com/mbeImages/vdart.png",
             "speechText": "V dart is a digital workforce solutions company based out of Atlanta, GA with expertise in staffing \"Digital and Beyond\" technology skills. We specialize in providing the Fortune 1000 companies, niche hard to find skills in Social, Mobile, Advanced Analytics, Cloud, Machine Learning, Blockchain, Cybersecurity, AI and RPA. We’ve got over 10 years of experience in deploying resources in providing innovative and dependable workforce solutions across industry domains such as Technology, BFSI, Life Sciences, CPG and Retail",
             }
     ]
}

//logo
//https://gmsdcsai.s3.amazonaws.com/mbeImages/GMSDC_LOGO.png


const displayMbeList = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, Here is the list. <break time = '0.15s'/>`

    let length = mbesData.list.length

    let listItems = []

    mbesData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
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

    speechText += ' Say company name to know more details'

    if(handlerInput.hasAplSupport){

        let data = {
            title: mbesData.title,
            hintText: `Tell me about infosmart`,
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

    contexts.unshift(GC.CONTEXTS.MBE_MENU);

    sessionAttributes.contexts = contexts

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

const displayMbeMember = (handlerInput, mbeName) => {

    const { responseBuilder } = handlerInput
    let mbeMemData = mbesData.list.find( item => item.id === mbeName);
    let speechText = ''
    if(!mbeMemData) speechText = `Sorry, unable to get mbe with that name . You can say view mbes to see all mbes`;
    else {
        speechText = mbeMemData.speechText
        if (handlerInput.hasAplSupport) {
            let data = {
                backgroundImage: "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/detail/DetailListBackground_Dark.png",
                title: mbeMemData.name,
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
    }
    return responseBuilder
            .speak(speechText)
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
    let Alexa = handlerInput.Alexa;
    const { requestEnvelope } = handlerInput;
    const infoTypeSlot = Alexa.getSlot(requestEnvelope, 'infoType');
    const infoType = getValueBySlot(infoTypeSlot)
    const mbeNameSlot = Alexa.getSlot(requestEnvelope, 'mbeName');
    const mbeName = getValueBySlot(mbeNameSlot)

    let speechText = `Sorry, I didn't get that can you repeat it again!`
    if(mbeName) return displayMbeMember(handlerInput, mbeName)
    else if(infoType){
        if(infoType === "mbe") return displayMbeList(handlerInput)
    }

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

    