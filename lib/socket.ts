'use client';

/**
 * Socket.io client initialization and event handling
 */

let socketInstance: any = null;

export interface SocketEvents {
  attendanceMarked: {
    classId: string;
    recordCount: number;
    timestamp: string;
  };
  leaveApproved: {
    userId: string;
    requestId: string;
    approved: boolean;
  };
  notificationReceived: {
    type: string;
    message: string;
    timestamp: string;
  };
  connect: void;
  disconnect: void;
}

/**
 * Initialize Socket.io connection
 * @returns Socket instance
 */
export function initializeSocket() {
  if (socketInstance) {
    return socketInstance;
  }

  // Dynamic import for Socket.io client (prevents SSR issues)
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const io = require('socket.io-client').default || require('socket.io-client');
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

    socketInstance = io(socketUrl, {
      namespace: '/dashboards',
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling'],
    });

    setupSocketListeners();

    return socketInstance;
  } catch (error) {
    console.warn('Socket.io not available in this environment:', error);
    return null;
  }
}

/**
 * Setup default socket listeners
 */
function setupSocketListeners() {
  if (!socketInstance) return;

  socketInstance.on('connect', () => {
    console.log('Socket connected:', socketInstance.id);
  });

  socketInstance.on('disconnect', () => {
    console.log('Socket disconnected');
  });

  socketInstance.on('connect_error', (error: Error) => {
    console.error('Socket connection error:', error);
  });
}

/**
 * Get socket instance
 * @returns Socket instance or null
 */
export function getSocket() {
  return socketInstance;
}

/**
 * Disconnect socket
 */
export function disconnectSocket() {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
  }
}

/**
 * Emit event to socket
 * @param event - Event name
 * @param data - Event data
 */
export function emitSocketEvent<K extends keyof SocketEvents>(
  event: K,
  data: SocketEvents[K]
) {
  if (socketInstance) {
    socketInstance.emit(event, data);
  }
}

/**
 * Listen to socket event
 * @param event - Event name
 * @param callback - Callback function
 * @returns Unsubscribe function
 */
export function onSocketEvent<K extends keyof SocketEvents>(
  event: K,
  callback: (data: SocketEvents[K]) => void
): () => void {
  if (!socketInstance) {
    return () => {};
  }

  socketInstance.on(event, callback);

  return () => {
    socketInstance.off(event, callback);
  };
}

/**
 * Listen to socket event once
 * @param event - Event name
 * @param callback - Callback function
 */
export function onceSocketEvent<K extends keyof SocketEvents>(
  event: K,
  callback: (data: SocketEvents[K]) => void
) {
  if (socketInstance) {
    socketInstance.once(event, callback);
  }
}
