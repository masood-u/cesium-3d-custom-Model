import React, { useEffect, useRef } from "react";
import { Viewer, Entity, CameraFlyTo } from "resium";
import { Cartesian3, Color } from "cesium";

const GltfViewer = () => {
  // Set the coordinates where you want to place your model
  const position = Cartesian3.fromDegrees(73.0551, 33.6844, 100); // Islamabad

  // Point to the model.gltf inside the folder
  const modelUri = "/models/kimyasal+tanker_SON/model.gltf";

  return (
    <Viewer full>
      {/* Fly to the model when component loads */}
      <CameraFlyTo
        duration={3}
        destination={position}
      />

      {/* Show the model at the specified position */}
      <Entity
        name="Chemical Tanker"
        position={position}
        model={{
          uri: modelUri,
          minimumPixelSize: 128,
          maximumScale: 20000,
          color: Color.WHITE.withAlpha(1.0),
        }}
      />
    </Viewer>
  );
};

export default GltfViewer;