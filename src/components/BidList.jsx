import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./BidList.css";

const API_URL = "https://edtech-exam-api.vercel.app/api/bids";

function BidList() {
  const [bids, setBids] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const buildUrl = (search, sort) => {
    const params = new URLSearchParams();
    if (search) params.append("createdBy", search);
    if (sort) params.append("sortBy", sort);
    const query = params.toString();
    return query ? `${API_URL}?${query}` : API_URL;
  };

  const fetchBids = async (search = "", sort = "") => {
    setLoading(true);
    try {
      const res = await fetch(buildUrl(search, sort));
      const data = await res.json();
      setBids(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBids();
  }, []);

  const handleSearch = () => {
    fetchBids(searchTerm, sortBy);
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSortBy(val);
    fetchBids(searchTerm, val);
  };

  return (
    <div className="bid-list-page">
      {/* Top bar */}
      <div className="top-bar">
        <div className="filter-section">
          <span className="bid-created-label">Bid Created</span>
          <button className="filter-btn">Today</button>
          <button className="filter-btn">Yesterday</button>
          <button className="filter-btn">Calendar</button>
        </div>
        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
          <select className="sort-select" value={sortBy} onChange={handleSortChange}>
            <option value="">Sort by Date</option>
            <option value="asc">Oldest First</option>
            <option value="desc">Newest First</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        {loading ? (
          <p className="loading-text">Loading bids...</p>
        ) : (
          <table className="bid-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Bid Number<br />Created by</th>
                <th>Start Date<br />&amp; Time</th>
                <th>Bid Time<br />Remaining</th>
                <th>From city<br />To city</th>
                <th>Vehicle Type, Size<br />Body, No. of Vehicle</th>
                <th>Material Weight<br />(in kg)</th>
                <th>Assigned Staff<br />Staff Id</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((bid, index) => (
                <tr
                  key={bid.id}
                  onClick={() => navigate(`/bid/${bid.id}`)}
                  className="bid-row"
                >
                  <td>{index + 1}</td>
                  <td>
                    <span className="bid-number">{bid.bidNumber}</span>
                    <br />
                    <span className="created-by">{bid.createdBy}</span>
                  </td>
                  <td>
                    {bid.startDate}
                    <br />
                    {bid.startTime}
                  </td>
                  <td className="time-remaining">{bid.timeRemaining}</td>
                  <td>
                    {bid.fromCity}
                    <br />
                    {bid.toCity || bid.tocity}
                  </td>
                  <td>
                    {bid.vehicleType}
                    <br />
                    {bid.bodyType}
                    <br />
                    {bid.noOfVehicles || bid.noofVehicles}
                  </td>
                  <td>{bid.materialWeight || bid.materialweight}</td>
                  <td>
                    {bid.assignedStaff}
                    <br />
                    <span className="staff-id">{bid.staffId}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default BidList;
