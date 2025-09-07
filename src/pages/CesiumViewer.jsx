import React,{useEffect,useState} from "react";
import { Cartesian3, Ion } from "cesium";
import { Viewer, Entity, CameraFlyTo } from "resium";
import "cesium/Build/Cesium/Widgets/widgets.css";

Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzMzNkMWVjMy04ZWRhLTQ0OWItODU1MC0yMGRiODI5OTkyOTUiLCJpZCI6MzExMjcyLCJpYXQiOjE3NDk2Mzc2MDV9.uZVtmwuXxOoFO3MfjbWioeCHMi_cU5RDUnj8g7B1gOQ"; 

const CesiumViewer = () => {
  const [mineCraftPoints, setMineCraftPoints] = useState([]);

   const targetLocation = {
    lon: 23.50847495602096,
    lat: -0.7913286770683783,
    height: 2000,
  };

  useEffect(() => {
    fetch('/geo/points.geojson')
      .then((res) => res.json())
      .then((geojson) => {
        const points = geojson.features.map((feature) => {
          const [lon, lat] = feature.geometry.coordinates;
          return { lon, lat };
        });
        setMineCraftPoints(points);
      });
  }, []);

  return (
    <Viewer style={{ width: '100vw', height: '100vh' }}>
      {mineCraftPoints.map((point, index) => (
        <Entity
          key={index}
          name={`Minecraft ${index + 1}`}
          position={Cartesian3.fromDegrees(point.lon, point.lat, 5)}
          model={{ uri: '/models/minecraft.glb', scale: 50 }}
        />
      ))}

      <CameraFlyTo
        destination={Cartesian3.fromDegrees(
          targetLocation.lon,
          targetLocation.lat,
          targetLocation.height
        )}
        duration={3} 
      />
    </Viewer>
  );
};

export default CesiumViewer;
