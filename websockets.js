let ws = null;
function connectWebSocket() {
    const token = getToken();
    if (!token) return;
    ws = new WebSocket(`wss://api.chess-platform.com/ws?token=${token}`);
    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        handleWebSocketMessage(data);
    };
    ws.onclose = () => setTimeout(connectWebSocket, 3000);
}
function handleWebSocketMessage(data) {
    if (data.type === 'challenge') showNotification('New Challenge!', `${data.from} challenges you!`);
    if (data.type === 'move') updateBoardFromOpponent(data.move);
}
function sendWebSocketMessage(type, payload) { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type, payload })); }