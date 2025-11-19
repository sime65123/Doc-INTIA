import PropTypes from "prop-types";
import { FaEdit, FaTrash } from "react-icons/fa";
import BranchBadge from "./BranchBadge";

function ClientTable({ clients, onEdit, onDelete }) {
    if (!clients.length) {
        return <p className="empty-state">Aucun client enregistré pour le moment.</p>;
    }

    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Client</th>
                        <th>Contact</th>
                        <th>Succursale</th>
                        <th>National ID</th>
                        <th />
                    </tr>
                </thead>
                <tbody>
                    {clients.map((client) => (
                        <tr key={client.id}>
                            <td>
                                <p className="table-title">
                                    {client.last_name.toUpperCase()} {client.first_name}
                                </p>
                                <span className="muted">{client.gender === "F" ? "Mme" : "M./Autre"}</span>
                            </td>
                            <td>
                                <p>{client.email}</p>
                                <span className="muted">{client.phone}</span>
                            </td>
                            <td>
                                <BranchBadge city={client.branch_detail.city} />
                            </td>
                            <td>{client.national_id}</td>
                            <td className="actions">
                                <button className="icon-btn" onClick={() => onEdit(client)} title="Modifier">
                                    <FaEdit />
                                </button>
                                <button className="icon-btn danger" onClick={() => onDelete(client.id)} title="Supprimer">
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

ClientTable.propTypes = {
    clients: PropTypes.array.isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export default ClientTable;

