const actions = require('./actions/intents');

let actionMap = new Map();

actionMap.set('MainMenuIntent', actions.mainMenuHandler);
actionMap.set('MonthsIntent', actions.eventsHandler);

module.exports = actionMap