import React from 'react';
import { FaBell, FaExclamationCircle, FaCheck } from 'react-icons/fa';

const Notification = ({ notification }) => {
  const { message, type = 'info' } = notification;

  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  }[type];

  const icon = {
    success: <FaCheck />,
    error: <FaExclamationCircle />,
    warning: <FaExclamationCircle />,
    info: <FaBell />,
  }[type];

  return (
    <div
      className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-bounce z-50`}
    >
      {icon}
      <span>{message}</span>
    </div>
  );
};

export default Notification;
