import React from "react";
import { MapContainer, Marker, Popup, Tooltip, useMapEvent } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Layers from "./Layers";
import useDutyStore from "../../store/useDutyStore";

const ClieckToAdd = ({ adding, onPick })=>{
  useMapEvent({
    click(e) {
      if (adding) onPick(e.latlng.lat, e.latlng.lng);
    }
  })
  return;
};

const MapView = ({ adding, onPick }) => {
  const centerPosition = [13, 100];
  const locations = useDutyStore((state)=> state.localtions);

  return (
    <div className="flex-1">
      <MapContainer
        center={centerPosition}
        zoom={7}
        scrollWheelZoom={true}
        className="h-full"
      >
        <Layers />
        <ClieckToAdd adding={adding} onPick={onPick} />

        {
          locations.map((v,i)=>{
            return <Marker key={i} position={[v.lat,v.lng]}>
              <Popup>
                <div className="text-sm">
                  {v.name}
                </div>
              </Popup>
              <Tooltip direction="center">
                 <div className="text-sm">
                  {v.name}
                </div>
              </Tooltip>
            </Marker>
          })
        }
      </MapContainer>
    </div>
  );
};

export default MapView;
