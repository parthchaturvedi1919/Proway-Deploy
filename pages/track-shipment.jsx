// pages/track-shipment.jsx
import TrackShipment from '../src/components/TrackShipment';

export async function getServerSideProps(context) {
  const { shipmentNumber } = context.query;

  let trackingData = null;
  if (shipmentNumber) {
    const res = await fetch(`http://localhost:3000/api/track/${shipmentNumber}`);
    if (res.ok) {
      trackingData = await res.json();
    }
  }

  return { props: { trackingData } };
}

export default function TrackShipmentPage({ trackingData }) {
  return <TrackShipment initialData={trackingData} />;
}
