import React from "react";
import {
  LayersControl,
  Marker,
  TileLayer,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Layers = () => {
  return (
    <div>
      <LayersControl>
        {/* 1. BaseMap */}
        <LayersControl.BaseLayer name="OpenSteetMap" checked>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </LayersControl.BaseLayer>

        {/* 2. Base WorldImagery Ref : https://leaflet-extras.github.io/leaflet-providers/preview/ */}
        <LayersControl.BaseLayer name="WorldImagery">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>

        <LayersControl.Overlay name="Overlay">
          <Marker position={[13, 101]} checked></Marker>
        </LayersControl.Overlay>
      </LayersControl>
    </div>
  );
};

export default Layers;
