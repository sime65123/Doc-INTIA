import PropTypes from "prop-types";

const palette = {
    Douala: "#0f766e",
    "Yaoundé": "#9333ea",
    default: "#2563eb",
};

function BranchBadge({ city }) {
    const color = palette[city] || palette.default;

    return (
        <span className="branch-badge" style={{ color, backgroundColor: `${color}1a` }}>
            {city}
        </span>
    );
}

BranchBadge.propTypes = {
    city: PropTypes.string.isRequired,
};

export default BranchBadge;

