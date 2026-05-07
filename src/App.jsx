import React, { useState } from 'react';
import AddApp from './components/AddApp';
import AppTile from './components/AppTile';
import "./Styles/App.css";
import AppDrawer from './overlays/AppDrawer';

const App = () => {
  const [apps, setApps] = useState([
  {
    id: 1,
    name: "YouTube",
    url: "https://youtube.com",
    icon: "data:image/png;base64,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"
  },
  {
    id: 2,
    name: "GitHub",
    url: "https://github.com",
    icon: "https://images.icon-icons.com/2406/PNG/512/github_git_icon_145985.png"
  },
  {
    id: 3,
    name: "Google",
    url: "https://google.com",
    icon: "data:image/jpeg;base64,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"
  }
]);
  const [showAddApp, setShowAddApp] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false); 

  function handleAdd(app) {
    setApps([...apps, app]);
    setShowAddApp(false);
  }

  return (
    <div className='portal'>

      {/* HEADER */}
      <div className="header">
        <div style={{display:'flex', gap: "20px"}}>
          <img
            src="src/assets/portal-logo.png"
            style={{ width: "70px", height: "70px", marginLeft: "40px" }}
            alt=""
          />
          <h3 style={{ fontSize: "40px", color: "white" }}>The Portal</h3>
        </div>
        <div style={{width:"500px", backgroundColor:"white",marginRight:"40px", borderRadius:"15px",height:"40px", display:"flex", justifyContent:"center",}}>
          <input type="text" name="" id=""  placeholder='Google Search'/>
        </div>
      </div>

      {/* MAIN */}
      <div className="mainBody">

        <div
          className="Tile addBtn"
          onClick={() => setShowAddApp(true)}
        >
          <div>+</div>
          <p>Add App</p>
        </div>

        <div className="appsRow">
          {apps.map(app => (
            <AppTile key={app.id} app={app} />
          ))}
        </div>

      </div>

      {/* DOCK */}
      <div className="dock">
        <img 
          src="src/assets/menu.png" 
          alt=""
          onClick={() => setShowDrawer(true)}
          style={{ cursor: "pointer" }}
        />
      </div>

      {/* ADD APP OVERLAY */}
      {showAddApp && (
        <div className="overlay" onClick={() => setShowAddApp(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <AddApp onAdd={handleAdd} />
            <button onClick={() => setShowAddApp(false)}>Close</button>
          </div>
        </div>
      )}

      {/* DRAWER OVERLAY */}
      {showDrawer && (
        <div className="overlay" onClick={() => setShowDrawer(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <AppDrawer apps={apps} />
            <button onClick={() => setShowDrawer(false)}>AppDrawer</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;