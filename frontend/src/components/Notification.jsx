import PropTypes from "prop-types";
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

function Notification({ type, message }) {
    if (!message) {
        return null;
    }

    const isError = type === "error";

    return (
        <div className={`notification ${isError ? "error" : "success"}`}>
            {isError ? <FaExclamationTriangle /> : <FaCheckCircle />}
            <span>{message}</span>
        </div>
    );
}

Notification.propTypes = {
    type: PropTypes.oneOf(["success", "error"]),
    message: PropTypes.string,
};

Notification.defaultProps = {
    type: "success",
    message: "",
};

export default Notification;

