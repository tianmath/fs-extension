import { Alert } from '@mui/material';

import { useNotificationMessage } from '../store/notificationStore';

const Notification = () => {
  const notification = useNotificationMessage();

  if (!notification) return null;

  return (
    <Alert
      style={{ marginTop: 10, marginBottom: 10 }}
      severity={notification.type}
    >
      {notification.text}
    </Alert>
  );
};

export default Notification;
