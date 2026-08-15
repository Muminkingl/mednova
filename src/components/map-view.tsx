"use client";

import * as React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { siteConfig } from "@/config";
import { useLanguage } from "@/components/language-provider";

const pinIcon = L.divIcon({
  className: "mednova-marker",
  html: `<div class="mednova-marker__pin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
  popupAnchor: [0, -30],
});

export default function MapView() {
  const { t } = useLanguage();
  const center: [number, number] = [siteConfig.map.lat, siteConfig.map.lng];

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={false}
      className="h-full w-full"
      attributionControl
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <Marker position={center} icon={pinIcon}>
        <Popup>
          <strong>{siteConfig.name}</strong>
          <br />
          {t.contact.infoTitle} — {siteConfig.address}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
