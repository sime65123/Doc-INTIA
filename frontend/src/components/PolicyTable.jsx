import PropTypes from "prop-types";
import { FaEdit, FaTrash } from "react-icons/fa";

function PolicyTable({ policies, onEdit, onDelete }) {
    if (!policies.length) {
        return <p className="empty-state">Aucune police enregistrée.</p>;
    }

    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Police</th>
                        <th>Client</th>
                        <th>Prime</th>
                        <th>Statut</th>
                        <th>Période</th>
                        <th />
                    </tr>
                </thead>
                <tbody>
                    {policies.map((policy) => (
                        <tr key={policy.id}>
                            <td>
                                <p className="table-title">{policy.product_name}</p>
                                <span className="muted">{policy.policy_number}</span>
                            </td>
                            <td>
                                {policy.client_detail.last_name} {policy.client_detail.first_name}
                            </td>
                            <td>{Number(policy.premium_amount).toLocaleString()} FCFA</td>
                            <td>
                                <span className={`status-badge status-${policy.status.toLowerCase()}`}>{policy.status}</span>
                            </td>
                            <td>
                                {policy.start_date} → {policy.end_date}
                            </td>
                            <td className="actions">
                                <button className="icon-btn" onClick={() => onEdit(policy)} title="Modifier">
                                    <FaEdit />
                                </button>
                                <button className="icon-btn danger" onClick={() => onDelete(policy.id)} title="Supprimer">
                                    <FaTrash />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

PolicyTable.propTypes = {
    policies: PropTypes.array.isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export default PolicyTable;

