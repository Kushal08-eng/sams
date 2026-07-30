// Socket.io wiring. The original Next.js app shipped a client-side
// socket.js that pointed at ws://localhost:3001 with no server ever
// listening there - real-time events were never actually wired up.
// Express makes this straightforward: we attach Socket.io to the same
// HTTP server the REST API runs on, so there's exactly one process and
// one port to deploy.

let io = null;

function initSocket(httpServer, corsOrigin) {
  const { Server } = require('socket.io');
  io = new Server(httpServer, {
    cors: { origin: corsOrigin, credentials: true },
  });

  io.on('connection', (socket) => {
    // Client joins rooms for the class(es)/user id it cares about so we can
    // target emits instead of broadcasting to everyone.
    socket.on('joinClass', (classId) => socket.join(`class:${classId}`));
    socket.on('joinUser', (userId) => socket.join(`user:${userId}`));
  });

  return io;
}

function emitToClass(classId, event, payload) {
  if (io) io.to(`class:${classId}`).emit(event, payload);
}

function emitToUser(userId, event, payload) {
  if (io) io.to(`user:${userId}`).emit(event, payload);
}

module.exports = { initSocket, emitToClass, emitToUser };
