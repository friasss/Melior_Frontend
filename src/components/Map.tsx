// src/components/Map.tsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // 👈 Importante: Estilos de Leaflet
import L from 'leaflet';

// --- Arreglo para el icono del marcador (Bug común de Leaflet en React) ---
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});
// --------------------------------------------------------------------------

const Map = () => {
  // Coordenadas iniciales (Ejemplo: Santiago, Rep. Dom. o tu ubicación)
  // Formato: [Latitud, Longitud]
  const position: [number, number] = [19.4326, -99.1332]; // Ciudad de México por defecto

  return (
    <div className="flex flex-col gap-4">
      {/* Título usando Tailwind */}
      <h2 className="text-2xl font-bold text-gray-800">Ubicación del Evento</h2>
      
      {/* Contenedor del Mapa con bordes y sombra de Tailwind */}
      <div className="h-96 w-full rounded-xl overflow-hidden shadow-lg border-2 border-gray-200 z-0">
        <MapContainer 
          center={position} 
          zoom={13} 
          scrollWheelZoom={true} 
          className="h-full w-full"
        >
          {/* Capa visual del mapa (OpenStreetMap) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Marcador */}
          <Marker position={position}>
            <Popup>
              ¡Hola! Aquí estamos. <br /> Usando React + Leaflet.
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default Map;