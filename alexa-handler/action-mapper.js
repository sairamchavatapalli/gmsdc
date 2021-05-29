const actions = require('./actions/intents');

let actionMap = new Map();

actionMap.set('MainMenuIntent', actions.mainMenuHandler);
actionMap.set('MonthsIntent', actions.eventsHandler);
actionMap.set('AMAZON.HelpIntent', actions.eventsHandler);
actionMap.set('AMAZON.RepeatIntent', actions.eventsHandler);

module.exports = actionMap