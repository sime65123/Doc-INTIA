import PropTypes from "prop-types";
import { useEffect, useState } from "react";

const defaultPolicy = {
    policy_number: "",
    product_name: "",
    policy_type: "AUTO",
    client: "",
    branch: "",
    premium_amount: "",
    coverage_amount: "",
    start_date: "",
    end_date: "",
    status: "DRAFT",
    notes: "",
};

function PolicyForm({ clients, branches, onSubmit, selectedPolicy, isLoading }) {
    const [formValues, setFormValues] = useState(defaultPolicy);

    useEffect(() => {
        if (selectedPolicy) {
            setFormValues({
                ...selectedPolicy,
                client: selectedPolicy.client,
                branch: selectedPolicy.branch,
            });
        } else {
            setFormValues(defaultPolicy);
        }
    }, [selectedPolicy]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit(formValues);
    };

    return (
        <form className="card form-card" onSubmit={handleSubmit}>
            <div className="form-header">
                <div>
                    <p className="form-eyebrow">Gestion des assurances</p>
                    <h3>{selectedPolicy ? "Modifier la police" : "Nouvelle police"}</h3>
                </div>
                {selectedPolicy && (
                    <button type="button" className="ghost-btn" onClick={() => setFormValues(defaultPolicy)}>
                        + Nouvelle
                    </button>
                )}
            </div>
            <div className="form-grid">
                <label>
                    Numéro
                    <input name="policy_number" value={formValues.policy_number} onChange={handleChange} required />
                </label>
                <label>
                    Produit
                    <input name="product_name" value={formValues.product_name} onChange={handleChange} required />
                </label>
                <label>
                    Type
                    <select name="policy_type" value={formValues.policy_type} onChange={handleChange}>
                        <option value="AUTO">Auto</option>
                        <option value="SANTE">Santé</option>
                        <option value="HABITATION">Habitation</option>
                        <option value="VOYAGE">Voyage</option>
                        <option value="VIE">Vie</option>
                        <option value="AUTRE">Autre</option>
                    </select>
                </label>
                <label>
                    Client
                    <select name="client" value={formValues.client} onChange={handleChange} required>
                        <option value="">-- Choisir --</option>
                        {clients.map((client) => (
                            <option key={client.id} value={client.id}>
                                {client.last_name} {client.first_name}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Succursale
                    <select name="branch" value={formValues.branch} onChange={handleChange} required>
                        <option value="">-- Choisir --</option>
                        {branches.map((branch) => (
                            <option key={branch.id} value={branch.id}>
                                {branch.name}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Prime annuelle (FCFA)
                    <input
                        name="premium_amount"
                        type="number"
                        value={formValues.premium_amount}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Couverture (FCFA)
                    <input
                        name="coverage_amount"
                        type="number"
                        value={formValues.coverage_amount}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Début
                    <input name="start_date" type="date" value={formValues.start_date} onChange={handleChange} required />
                </label>
                <label>
                    Fin
                    <input name="end_date" type="date" value={formValues.end_date} onChange={handleChange} required />
                </label>
                <label>
                    Statut
                    <select name="status" value={formValues.status} onChange={handleChange}>
                        <option value="DRAFT">Brouillon</option>
                        <option value="ACTIVE">Active</option>
                        <option value="SUSPENDED">Suspendue</option>
                        <option value="CANCELLED">Résiliée</option>
                        <option value="EXPIRED">Expirée</option>
                    </select>
                </label>
                <label className="grid-full">
                    Notes
                    <textarea name="notes" value={formValues.notes} onChange={handleChange} rows={3} />
                </label>
            </div>
            <button className="primary-btn" type="submit" disabled={isLoading}>
                {isLoading ? "Enregistrement..." : selectedPolicy ? "Mettre à jour" : "Créer"}
            </button>
        </form>
    );
}

PolicyForm.propTypes = {
    clients: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            first_name: PropTypes.string.isRequired,
            last_name: PropTypes.string.isRequired,
        })
    ).isRequired,
    branches: PropTypes.array.isRequired,
    onSubmit: PropTypes.func.isRequired,
    selectedPolicy: PropTypes.shape({
        id: PropTypes.number,
        client: PropTypes.number,
        branch: PropTypes.number,
    }),
    isLoading: PropTypes.bool,
};

PolicyForm.defaultProps = {
    selectedPolicy: null,
    isLoading: false,
};

export default PolicyForm;

