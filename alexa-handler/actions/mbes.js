const MBE = [
    {
        "name": "InfoSmart Technologies Inc.",
        "speech": "InfoSmart Technologies Inc.",
        "image": "https://gmsdc.s3.amazonaws.com/GMSDC_Images/InfoSmart.png",
        "orientation": "horizontal",
        "text": "InfoSmart Technologies is a strategic distinguished IT Services consulting, staffing and technology services company headquartered in Atlanta. InfoSmart Technologies is a global information technology firm providing software solutions for corporations of all sizes in various industries. With 18+ years of IT expertise, our clients consider us a strategic partner because we are adept at achieving results based on our proven ability to meet and surpass our clients’ goals and objectives through effective and efficient consultation, project management and ideation, conceptualization and implementation."
    },
    {
       "name": "Georgia's Own",
       "speech": "Georgia's Own",
       "image": "https://gmsdc.s3.amazonaws.com/GMSDC_Images/Georgia's+Own.png",
       "orientation": "vertical",
       "text": "We would like to introduce Georgia's Own, a digital collection of minority business owners who represent the best of what Georgia has to offer. These companies span multiple industries from manufacturing and transportation to retail and technology."
    },
    {
        "name": "Six Consulting",
        "speech": "Six Consulting",
        "image": "https://gmsdc.s3.amazonaws.com/GMSDC_Images/Six+Consulting.png",
        "orientation": "vertical",
        "text": "Six Consulting is a Salesforce Consulting firm and Salesforce Silver Partner headquartered in Atlanta. Our motto is to reshape Salesforce to work in your world. We design and build solutions that helps our clients with a better employee and customer engagement utilizing Salesforce. Our work has won the respect of clients as well as several awards. Some of our clients includes WestRock, Emory Healthcare, Benjamin Moore, City of Dallas, HNTB and Carnival Corporation amongst other."
    },
    {
        "name": "Pyramid",
        "speech": "Pyramid",
        "image": "null",
        "orientation": "null",
        "text": "Pyramid Consulting, Inc. has moved to a new high-tech, eco-friendly global headquarters in Alpharetta, where Mayor of Alpharetta, Jim Gilvin, and Alpharetta Chamber of Commerce CEO, Nancy Hoehn, helped with the ribbon cutting honors. This milestone is just the next step in the very long way that Pyramid has come in the 23+ years since we started with 3 people working out of a basement with a dream and determination.Today, Pyramid is a $250 million, global staffing and enterprise solutions company with 14 US offices and locations throughout Canada, UK, EU, and Asia. Our mission is to enable our clients to become more agile and competitive through the innovative use of technology, process and people."
    },
    {   
        "name": "ACS Group",
        "speech": "ACS Group",
        "image": "https://gmsdc.s3.amazonaws.com/GMSDC_Images/ACS+Group.png",
        "orientation": "horizontal",
        "text": "(ACS) is a global IT consulting firm based in Duluth, Georgia whose clients includes Fortune 1000 companies and the mid-market. In a span of 20 years, ACS has grown from a small Georgia-based information technology to the largest minority-owned information technology staffing firm in the United States. The ACS team encompasses more than15,000 employees and consultants in nine (9) countries."
    },
    {
        "name": "Atlanta Life",
        "speech": "Atlanta Life",
        "image": "https://gmsdc.s3.amazonaws.com/GMSDC_Images/Atlanta+Life.png",
        "orientation": "horizontal",
        "text": "Atlanta Life is a distinguished insurance services provider located in the heart of Atlanta, in the One Ninety One Peachtree Tower. Our mission is to build upon a century of exceptional service as a trusted advisor by partnering with clients to reach their financial goals through thought leadership, customized solutions, and unparalleled execution."
    },
    {
        "name": "Vdart",
        "speech": "V dart",
        "image": "https://gmsdc.s3.amazonaws.com/GMSDC_Images/Vdart.png",
        "orientation": "horizontal",
        "text": "Vdart is a digital workforce solutions company based out of Atlanta, GA with expertise in staffing “Digital & Beyond” technology skills. We specialize in providing the Fortune 1000 companies, niche hard to find skills in Social, Mobile, Advanced Analytics, Cloud, Machine Learning, Blockchain, Cybersecurity, AI and RPA. We’ve got over 10 years of experience in deploying resources in providing innovative and dependable workforce solutions across industry domains such as Technology, BFSI, Life Sciences, CPG & Retail"
    }
]

const MbeMemberHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Sorry, I didn't get that can you repharse that!`;

    let speechText = ' Well we have '

    let length = MBE.length

    MBE.forEach( item, i => {
        if(i === length - 1) speechText += `and ${item.name}`;
        else speechText += `${item.name},`;
    })

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    MbeMemberHandler
}