import React,{useEffect,useState} from "react";
import { Cartesian3, Ion } from "cesium";
import { Viewer, Entity, CameraFlyTo } from "resium";
import "cesium/Build/Cesium/Widgets/widgets.css";

import {locations} from '../utils/locations';

Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzMzNkMWVjMy04ZWRhLTQ0OWItODU1MC0yMGRiODI5OTkyOTUiLCJpZCI6MzExMjcyLCJpYXQiOjE3NDk2Mzc2MDV9.uZVtmwuXxOoFO3MfjbWioeCHMi_cU5RDUnj8g7B1gOQ"; 

function ShowLocations() {

    const [location,setLocation] = useState({
    name: "Burj Khalifa",
    lon: 55.2753,
    lat: 	25.1867,
    height: 2000,
  });
    console.log(location)
     const handleChange = (event) => {
        const point = locations.find((l)=>l.name==event.target.value)
    setLocation(point);
  };

  return (
     <Viewer style={{ width: '100vw', height: '100vh' }}>

<div style={{
    position: 'absolute', top: '20px', left: '20px', zIndex: 1000,}}>

          <label htmlFor="dropdown" style={{ display: 'block', marginBottom: '8px' }}>
        Choose an option:
      </label>

      <select
        id="dropdown"
         defaultValue={location}
        onChange={handleChange}
        style={{
            padding: '8px 12px',
            fontSize: '16px',
            borderRadius: '4px',
            border: '1px solid #ccc',
        }}
        >
            {
            locations.map((location, index) => (
                <option key={index} value={location.name}>
                    {location.name}
                </option>
            ))  
            }
        
      </select>
          </div>
  {location &&
          <CameraFlyTo
            destination={Cartesian3.fromDegrees(
              location.lon,
              location.lat,
              location.height
            )}
            duration={3} 
          />}
        </Viewer>
  )
}

export default ShowLocations;