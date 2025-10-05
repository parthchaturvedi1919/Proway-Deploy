import shipments from '../../../src/data/shipments.json';

export default function handler(req, res) {
  const { shipmentNumber } = req.query;
  const shipment = shipments[shipmentNumber];

  if (!shipment) {
    return res.status(404).json({ error: "Shipment not found" });
  }

  return res.status(200).json(shipment);
}
