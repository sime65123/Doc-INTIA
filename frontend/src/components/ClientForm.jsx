import PropTypes from "prop-types";
import { useEffect, useState } from "react";

const initialState = {
    first_name: "",
    last_name: "",
    gender: "N",
    email: "",
    phone: "",
    address: "",
    city: "",
    national_id: "",
    branch: "",
};

/**
 * Form used both for creating and updating a client.
 * Inputs are kept minimal so that the recruiter can focus on the UX flow.
 */
function ClientForm({ branches, onSubmit, selectedClient, isLoading }) {
    const [formValues, setFormValues] = useState(initialState);

    useEffect(() => {
        if (selectedClient) {
            setFormValues({
                ...selectedClient,
                branch: selectedClient.branch,
            });
        } else {
            setFormValues(initialState);
        }
    }, [selectedClient]);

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
                    <p className="form-eyebrow">Gestion des clients</p>
                    <h3>{selectedClient ? "Mettre à jour le client" : "Nouveau client"}</h3>
                </div>
                {selectedClient && (
                    <button type="button" className="ghost-btn" onClick={() => setFormValues(initialState)}>
                        + Nouveau
                    </button>
                )}
            </div>

            <div className="form-grid">
                <label>
                    Prénom
                    <input name="first_name" value={formValues.first_name} onChange={handleChange} required />
                </label>
                <label>
                    Nom
                    <input name="last_name" value={formValues.last_name} onChange={handleChange} required />
                </label>
                <label>
                    Genre
                    <select name="gender" value={formValues.gender} onChange={handleChange}>
                        <option value="N">Non spécifié</option>
                        <option value="F">Féminin</option>
                        <option value="M">Masculin</option>
                    </select>
                </label>
                <label>
                    Email
                    <input name="email" type="email" value={formValues.email} onChange={handleChange} required />
                </label>
                <label>
                    Téléphone
                    <input name="phone" value={formValues.phone} onChange={handleChange} required />
                </label>
                <label>
                    Adresse
                    <input name="address" value={formValues.address} onChange={handleChange} />
                </label>
                <label>
                    Ville
                    <input name="city" value={formValues.city} onChange={handleChange} />
                </label>
                <label>
                    N° Identification
                    <input name="national_id" value={formValues.national_id} onChange={handleChange} required />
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
            </div>

            <button className="primary-btn" type="submit" disabled={isLoading}>
                {isLoading ? "Enregistrement..." : selectedClient ? "Mettre à jour" : "Enregistrer"}
            </button>
        </form>
    );
}

ClientForm.propTypes = {
    branches: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired,
        })
    ).isRequired,
    onSubmit: PropTypes.func.isRequired,
    selectedClient: PropTypes.shape({
        id: PropTypes.number,
        branch: PropTypes.number,
    }),
    isLoading: PropTypes.bool,
};

ClientForm.defaultProps = {
    selectedClient: null,
    isLoading: false,
};

export default ClientForm;

