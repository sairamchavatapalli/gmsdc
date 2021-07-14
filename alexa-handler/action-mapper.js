const actions = require('./actions/intents');

const { YesHandler } = require('./actions/yes-handler');
const { TouchHandler } = require('./actions/touch-event');
const { OrdinalHandler } = require('./actions/ordinal-handler');
const { GoBackHandler } = require('./actions/go-back');
const { MoreIntentHandler } = require('./actions/more-intent')
const { ResumeMediaHandler,
    PauseMediaHandler, StartOverMediaHandler, PreviousMediaHandler, 
    NextMediaHandler, AudioPlayerEventHandler,
    PlaybackControllerHandler, UnSupportedMediaCommandHandler } = require('./actions/media-helper')

let actionMap = new Map();

actionMap.set('LaunchRequest', actions.LaunchHandler);
actionMap.set('MainMenuIntent', actions.MainMenuHandler);
actionMap.set('EventIntent', actions.EventsHandler);
actionMap.set('TellAboutIntent', actions.TellAboutHandler);
actionMap.set('OrdinalIntent', OrdinalHandler);
actionMap.set('GoBackIntent', GoBackHandler);
actionMap.set('MoreIntent', MoreIntentHandler);
actionMap.set('GmsdcTvIntent', actions.GmsdcTvHandler);
actionMap.set('AudioPlayerHandler', AudioPlayerEventHandler);
actionMap.set('PlaybackControllerHandler', PlaybackControllerHandler);
actionMap.set('GetCertifiedIntent', actions.GetCertifiedHandler);
actionMap.set('AMAZON.NextIntent', NextMediaHandler);
actionMap.set('AMAZON.LoopOffIntent', UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.LoopOnIntent', UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.ShuffleOnIntent', UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.ShuffleOffIntent', UnSupportedMediaCommandHandler);
actionMap.set('AMAZON.PreviousIntent',PreviousMediaHandler);
actionMap.set('AMAZON.PauseIntent', PauseMediaHandler);
actionMap.set('AMAZON.ResumeIntent', ResumeMediaHandler);
actionMap.set('AMAZON.StartOverIntent', StartOverMediaHandler);
actionMap.set('AMAZON.CancelIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.StopIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.HelpIntent', actions.HelpHandler);
actionMap.set('AMAZON.RepeatIntent', actions.RepeatHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('AMAZON.FallbackIntent', actions.FallbackHandler);
actionMap.set('Alexa.Presentation.APL.UserEvent', TouchHandler)

module.exports = actionMap