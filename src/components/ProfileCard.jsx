import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ name, image, description }) => {
  return (
    <div className="profile-card">
      <div className="profile-image">
        <img src={image} alt={`${name}'s profile`} />
      </div>
      <div className="profile-content">
        <h3 className="profile-name">{name}</h3>
        <p className="profile-description">{description}</p>
      </div>
    </div>
  );
};

export default ProfileCard;