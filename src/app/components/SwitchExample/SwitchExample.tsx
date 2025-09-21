import { useState } from "react";
import Switch from "react-switch";
import "./SwitchExample.css";
function SwitchExample() {
  const [checked, setChecked] = useState<boolean>(false);

  const handleChange = (nextChecked: boolean) => {
    setChecked(nextChecked);
  };

  return (
    <label className="switch-container">
      <span className="switch-label"></span>
      <Switch
      onColor="#000000"
      onChange={handleChange} 
      checked={checked} />
    </label>
  );
}

export default SwitchExample;
