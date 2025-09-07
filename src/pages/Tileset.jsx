import {useEffect, useState} from "react";
import "cesium/Build/Cesium/Widgets/widgets.css";
import { Ion, Rectangle, Math as CesiumMath } from "cesium";
import { Viewer, CameraFlyTo, Cesium3DTileset } from "resium";

Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzMzNkMWVjMy04ZWRhLTQ0OWItODU1MC0yMGRiODI5OTkyOTUiLCJpZCI6MzExMjcyLCJpYXQiOjE3NDk2Mzc2MDV9.uZVtmwuXxOoFO3MfjbWioeCHMi_cU5RDUnj8g7B1gOQ"; 

const CesiumViewer = () => {
    const [flyToRegion, setFlyToRegion] = useState(null);
 
  useEffect(() => {
    fetch("/tileset/tileset.json")
      .then((res) => res.json())
      .then((tileset) => {
        const region = tileset.root?.boundingVolume?.region;
        if (region && region.length >= 4) {
          const west = CesiumMath.toDegrees(region[0]);
          const south = CesiumMath.toDegrees(region[1]);
          const east = CesiumMath.toDegrees(region[2]);
          const north = CesiumMath.toDegrees(region[3]);

          const rectangle = Rectangle.fromDegrees(west, south, east, north);
          setFlyToRegion(rectangle);
        }
      });
  }, []);

  return (
    <Viewer style={{ width: "100vw", height: "100vh" }}>
      <Cesium3DTileset url="/tileset/tileset.json" />
      {flyToRegion && (
        <CameraFlyTo destination={flyToRegion} duration={3} />
      )}
    </Viewer>
  );
};


export default CesiumViewer;
