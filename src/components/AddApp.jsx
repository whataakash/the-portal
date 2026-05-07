import { useState } from "react";
import "./AddApp.css";

export default function AddApp({ onAdd }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState("");

  function handleAdd() {
    const app = {
      id: Date.now(),
      name,
      url,
      icon: icon,
    };

    onAdd(app);

    setName("");
    setUrl("");
    setIcon("");
  }

  return (
    <div style={{display:"flex", flexDirection:"column",gap:"10px"}}>
      <input style={{color:"white",border:"2px solid black",borderRadius:"10px"}} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input style={{color:"white",border:"2px solid black",borderRadius:"10px"}} placeholder="URL" value={url} onChange={(e) => setUrl(e.target.value)} />
      <input style={{color:"white",border:"2px solid black",borderRadius:"10px"}} placeholder="Icon URL" value={icon} onChange={(e) => setIcon(e.target.value)} />

      <button style={{color:"white",border:"2px solid black",borderRadius:"10px"}} onClick={handleAdd}>Add</button>
    </div>
  );
}