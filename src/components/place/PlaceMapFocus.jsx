"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("./PlaceMapFocusClient"), {
  ssr: false,
});

export default function PlaceMapFocus(props) {
  return <Map {...props} />;
}
