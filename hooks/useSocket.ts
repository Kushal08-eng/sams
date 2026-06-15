'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  initializeSocket,
  disconnectSocket,
  getSocket,
  onSocketEvent,
  SocketEvents,
} from '@/lib/socket';

interface UseSocketReturn {
  socket: any;
  connected: boolean;
}

/**
 * Custom hook for Socket.io integration
 * @returns Socket instance and connection status
 */
export function useSocket(): UseSocketReturn {
  const [socket, setSocket] = useState<any>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Initialize socket on mount
    const socketInstance = initializeSocket();
    setSocket(socketInstance);

    if (socketInstance) {
      // Listen for connection events
      socketInstance.on('connect', () => {
        setConnected(true);
        console.log('Socket connected');
      });

      socketInstance.on('disconnect', () => {
        setConnected(false);
        console.log('Socket disconnected');
      });
    }

    // Cleanup on unmount
    return () => {
      // Don't disconnect here - keep connection alive across navigation
      // disconnectSocket();
    };
  }, []);

  return { socket, connected };
}

/**
 * Hook to listen to a specific socket event
 * @param event - Event name
 * @param callback - Callback function
 */
export function useSocketEvent<K extends keyof SocketEvents>(
  event: K,
  callback: (data: SocketEvents[K]) => void
) {
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    socket.on(event, callback);

    return () => {
      socket.off(event, callback);
    };
  }, [socket, event, callback]);
}

/**
 * Hook to emit a socket event
 * @returns Function to emit events
 */
export function useSocketEmit() {
  const { socket } = useSocket();

  const emit = useCallback(
    <K extends keyof SocketEvents>(event: K, data: SocketEvents[K]) => {
      if (socket) {
        socket.emit(event, data);
      }
    },
    [socket]
  );

  return emit;
}

/**
 * Hook to get real-time notifications
 * @returns Notifications array and connection status
 */
export function useNotifications() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const { socket, connected } = useSocket();

  useEffect(() => {
    if (!socket) return;

    const handleNotification = (data: SocketEvents['notificationReceived']) => {
      setNotifications((prev) => [
        { id: Date.now(), ...data },
        ...prev.slice(0, 9), // Keep last 10
      ]);
    };

    socket.on('notificationReceived', handleNotification);

    return () => {
      socket.off('notificationReceived', handleNotification);
    };
  }, [socket]);

  return { notifications, connected };
}

/**
 * Hook to listen for attendance updates
 * @returns Attendance update data
 */
export function useAttendanceUpdates() {
  const [update, setUpdate] = useState<SocketEvents['attendanceMarked'] | null>(null);

  useSocketEvent('attendanceMarked', (data) => {
    setUpdate(data);
  });

  return update;
}

/**
 * Hook to listen for leave approval updates
 * @returns Leave approval data
 */
export function useLeaveUpdates() {
  const [update, setUpdate] = useState<SocketEvents['leaveApproved'] | null>(null);

  useSocketEvent('leaveApproved', (data) => {
    setUpdate(data);
  });

  return update;
}
