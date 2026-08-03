import { useTaskContext } from '../context/TaskContext';

export const useWebSocket = () => {
  const { wsConnected, toasts, removeToast } = useTaskContext();
  return { isConnected: wsConnected, toasts, removeToast };
};
