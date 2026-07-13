import { WebSocketServer, WebSocket } from 'ws';
import { handleLeadRoutingRequest } from "@creftys/api-gateway";

export function createRoutingWebSocketServer(port = 8080) {
  const wss = new WebSocketServer({ port });

  wss.on('connection', (ws: WebSocket) => {
    ws.on('message', async (data: Buffer) => {
      try {
        const request = JSON.parse(data.toString());
        const result = await handleLeadRoutingRequest(request);
        ws.send(JSON.stringify({ status: 'routed', data: result }));
      } catch (err: any) {
        ws.send(JSON.stringify({ status: 'error', message: err.message }));
      }
    });
  });

  console.log(`[Realtime Routing] WebSocket server on port ${port}`);
  return wss;
}
