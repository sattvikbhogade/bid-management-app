import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BidDetail.css";

const getStatusColor = (status) => {
  if (status === "live") return "#22c55e";
  if (status === "responded") return "#3b82f6";
  return "#ef4444";
};

function BidDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bid, setBid] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://edtech-exam-api.vercel.app/api/bids?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBid(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading-text">Loading...</p>;
  if (!bid) return <p className="loading-text">Bid not found.</p>;

  const rows = [
    ["Bid Number", bid.bidNumber],
    ["Created By", bid.createdBy],
    ["Start Date", bid.startDate],
    ["Start Time", bid.startTime],
    ["Time Remaining", bid.timeRemaining],
    ["From City", bid.fromCity],
    ["To City", bid.toCity || bid.tocity],
    ["Vehicle Type", bid.vehicleType],
    ["Body Type", bid.bodyType],
    ["Number of Vehicles", bid.noOfVehicles || bid.noofVehicles],
    ["Material Weight", `${bid.materialWeight || bid.materialweight} kg`],
    ["Response Count", bid.response],
    ["Assigned Staff", bid.assignedStaff],
    ["Staff ID", bid.staffId],
  ];

  return (
    <div className="bid-detail-page">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>
        <h2 className="detail-title">Bid Details</h2>
      </div>

      <div className="detail-card">
        <table className="detail-table">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td className="detail-label">{label}</td>
                <td className="detail-value">{value}</td>
              </tr>
            ))}
            <tr>
              <td className="detail-label">Status</td>
              <td className="detail-value">
                <span
                  className="status-badge"
                  style={{ color: getStatusColor(bid.status), borderColor: getStatusColor(bid.status) }}
                >
                  {bid.status}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BidDetail;
