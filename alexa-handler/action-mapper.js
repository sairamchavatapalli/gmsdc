const actions = require('./actions/intents');

const { YesHandler } = require('./actions/yes-handler');
const { TouchHandler } = require('./actions/touch-event');
const { OrdinalHandler } = require('./actions/ordinal-handler');
const { GoBackHandler } = require('./actions/go-back');
const { MoreIntentHandler } = require('./actions/more-intent')

let actionMap = new Map();

actionMap.set('LaunchRequest', actions.LaunchHandler);
actionMap.set('MainMenuIntent', actions.MainMenuHandler);
actionMap.set('EventIntent', actions.EventsHandler);
actionMap.set('TellAboutIntent', actions.TellAboutHandler);
actionMap.set('OrdinalIntent', OrdinalHandler);
actionMap.set('GoBackIntent', GoBackHandler);
actionMap.set('MoreIntent', MoreIntentHandler);
actionMap.set('GmsdcTvIntent', actions.GmsdcTvHandler);
actionMap.set('AudioPlayerHandler', actions.AudioPlayerEventHandler);
actionMap.set('PlaybackControllerHandler', actions.PlaybackControllerHandler);
actionMap.set('GetCertifiedIntent', actions.GetCertifiedHandler);
actionMap.set('AMAZON.NextIntent', actions.NextMediaHandler);
actionMap.set('AMAZON.LoopOffIntent', actions.UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.LoopOnIntent', actions.UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.ShuffleOnIntent', actions.UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.ShuffleOffIntent', actions.UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.PreviousIntent', actions.PreviousMediaHandler);
actionMap.set('AMAZON.PauseIntent', actions.PauseMediaHandler);
actionMap.set('AMAZON.ResumeIntent', actions.ResumeMediaHandler);
actionMap.set('AMAZON.StartOverIntent', actions.StartOverMediaHandler);
actionMap.set('AMAZON.CancelIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.StopIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.HelpIntent', actions.HelpHandler);
actionMap.set('AMAZON.RepeatIntent', actions.RepeatHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('AMAZON.FallbackIntent', actions.FallbackHandler);
actionMap.set('Alexa.Presentation.APL.UserEvent', TouchHandler)

module.exports = actionMap