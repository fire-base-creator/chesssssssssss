function trackEvent(eventName, eventData = {}) {
    const data = { event: eventName, timestamp: new Date().toISOString(), user: getUser()?.id, ...eventData };
    navigator.sendBeacon('/api/analytics', JSON.stringify(data));
}
function trackGameStart() { trackEvent('game_start', { mode: vsBot ? 'vs_bot' : 'two_player' }); }
function trackGameEnd(result) { trackEvent('game_end', { result, moves: moveHistory.length }); }
function trackMove(piece, from, to) { trackEvent('move', { piece, from, to }); }