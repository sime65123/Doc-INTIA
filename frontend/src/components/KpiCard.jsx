import PropTypes from "prop-types";
import { motion } from "framer-motion";

/**
 * Reusable stat card with a subtle animation to keep the dashboard lively.
 */
function KpiCard({ icon, label, value, color }) {
    return (
        <motion.div
            className="kpi-card"
            style={{ borderTopColor: color }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div className="kpi-icon" style={{ backgroundColor: `${color}22`, color }}>
                {icon}
            </div>
            <div>
                <p className="kpi-label">{label}</p>
                <p className="kpi-value">{value}</p>
            </div>
        </motion.div>
    );
}

KpiCard.propTypes = {
    icon: PropTypes.node.isRequired,
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    color: PropTypes.string,
};

KpiCard.defaultProps = {
    color: "#2563eb",
};

export default KpiCard;

