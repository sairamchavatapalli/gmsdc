const actions = require('./actions/intents');

const { YesHandler } = require('./actions/yes-handler');

let actionMap = new Map();

actionMap.set('MainMenuIntent', actions.MainMenuHandler);
actionMap.set('MonthsIntent', actions.EventsHandler);
actionMap.set('AMAZON.HelpIntent', actions.HelpHandler);
actionMap.set('AMAZON.RepeatIntent', actions.MainMenuHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('AMAZON.FallbackIntent', actions.FallbackHandler);

module.exports = actionMap