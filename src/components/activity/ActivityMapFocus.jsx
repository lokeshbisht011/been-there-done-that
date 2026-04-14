"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("./ActivityMapFocusClient"), {
  ssr: false,
});

export default function ActivityMapFocus(props) {
  return <Map {...props} />;
}
