import React from 'react';

// Show online users in current room
const UserList = ({ users, currentUsername }) => {
  return (
    <div className="users-list">
      {users.length === 0 ? (
        <div className="no-users">No users online</div>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.userId} className={user.username === currentUsername ? 'current-user' : ''}>
              ● {user.username}
              {user.username === currentUsername && <span> (you)</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
