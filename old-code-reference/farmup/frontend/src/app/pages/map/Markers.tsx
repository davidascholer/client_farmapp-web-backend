import { AdvancedMarker, InfoWindow } from "@vis.gl/react-google-maps";
import { useState } from "react";
import StarredFarmCard from "../../components/StarredFarmCard";
import { FarmProfileClientViewType } from "@/shared/types";

type MarkersProps = {
  farms: FarmProfileClientViewType[];
  defaultPosition: { lat: number; lng: number };
};

const StandIcon = ({ type }: { type: number }) => {
  if (type === 1) {
    return <img src="/stand_map_icon.svg" width={42} height={60} />;
  }
  if (type === 2) {
    return <img src="/store_map_icon.svg" width={42} height={60} />;
  }
  return <img src="/nostand.svg" width={21} height={30} />;
};

const Markers = ({ farms, defaultPosition }: MarkersProps) => {
  const [farm, setFarm] = useState<FarmProfileClientViewType | null>(null);
  const [position, setPosition] = useState(defaultPosition);

  return (
    <>
      {farms.map((farm, index) => (
        <AdvancedMarker
          key={index}
          position={
            new google.maps.LatLng({
              lat: farm.location.coordinates.lat,
              lng: farm.location.coordinates.lng,
            })
          }
          onClick={() => {
            setFarm(farm);
            setPosition({
              lat: farm.location.coordinates.lat,
              lng: farm.location.coordinates.lng,
            });
          }}
          title={farm.name}
        >
          <span>
           <StandIcon type={farm.farm_type} />
          </span>
        </AdvancedMarker>
      ))}
      {farm ? (
        <InfoWindow position={position}>
          <StarredFarmCard
            farm={farm}
            className="bg-white border-none shadow-none"
          />
        </InfoWindow>
      ) : null}
    </>
  );
};

export default Markers;
