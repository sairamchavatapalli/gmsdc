const actions = require('./actions/intents');

const { YesHandler } = require('./actions/yes-handler');
const { TouchHandler } = require('./actions/touch-event');
const { OrdinalHandler } = require('./actions/ordinal-handler');
const { GoBackHandler } = require('./actions/go-back');

let actionMap = new Map();

actionMap.set('LaunchRequest', actions.LaunchHandler);
actionMap.set('MainMenuIntent', actions.MainMenuHandler);
actionMap.set('EventIntent', actions.EventsHandler);
actionMap.set('AMAZON.HelpIntent', actions.HelpHandler);
actionMap.set('AMAZON.RepeatIntent', actions.RepeatHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('AMAZON.FallbackIntent', actions.FallbackHandler);
actionMap.set('Alexa.Presentation.APL.UserEvent', TouchHandler)
actionMap.set('TellAboutIntent', actions.TellAboutHandler);
actionMap.set('OrdinalIntent', OrdinalHandler);
actionMap.set('AMAZON.PreviousIntent', GoBackHandler);
actionMap.set('GmsdcTvIntent', actions.GmsdcTvHandler)

module.exports = actionMap