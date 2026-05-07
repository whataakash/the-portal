import React from 'react';
import './AppTile.css';

const AppTile = ({ app }) => {
  return (
    <div className="Tile" onClick={() =>{
  const url = app.url.startsWith("http")
    ? app.url
    : `https://${app.url}`;
  window.open(url, "_blank");
}}>
      <img src={app.icon} alt={app.name} />
      <h4 style={{color:"white"}}>{app.name}</h4>
    </div>
  );
};

export default AppTile;

