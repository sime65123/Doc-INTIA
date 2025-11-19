import { useEffect, useMemo, useState } from "react";
import {
    createClient,
    createPolicy,
    deleteClient,
    deletePolicy,
    fetchBranches,
    fetchClients,
    fetchDashboard,
    fetchPolicies,
    updateClient,
    updatePolicy,
} from "./services/api";
import "./App.css";
import ClientForm from "./components/ClientForm";
import PolicyForm from "./components/PolicyForm";
import ClientTable from "./components/ClientTable";
import PolicyTable from "./components/PolicyTable";
import KpiCard from "./components/KpiCard";
import PremiumChart from "./components/PremiumChart";
import Notification from "./components/Notification";
import Loader from "./components/Loader";
import { FaChartLine, FaUsers, FaShieldAlt, FaSyncAlt } from "react-icons/fa";

function App() {
    const [branches, setBranches] = useState([]);
    const [clients, setClients] = useState([]);
    const [policies, setPolicies] = useState([]);
    const [dashboard, setDashboard] = useState(null);
    const [selectedClient, setSelectedClient] = useState(null);
    const [selectedPolicy, setSelectedPolicy] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notification, setNotification] = useState({ type: "success", message: "" });

    const policyTotals = useMemo(() => {
        const premium = policies.reduce((sum, policy) => sum + Number(policy.premium_amount), 0);
        return {
            premium: premium.toLocaleString("fr-FR"),
            count: policies.length,
        };
    }, [policies]);

    const notify = (type, message) => {
        setNotification({ type, message });
        setTimeout(() => setNotification({ type: "success", message: "" }), 4000);
    };

    const loadData = async () => {
        try {
            setLoading(true);
            const [branchData, clientData, policyData, dashboardData] = await Promise.all([
                fetchBranches(),
                fetchClients(),
                fetchPolicies(),
                fetchDashboard(),
            ]);
            setBranches(branchData);
            setClients(clientData);
            setPolicies(policyData);
            setDashboard(dashboardData);
        } catch (error) {
            notify("error", "Erreur lors du chargement des données. Vérifiez le backend.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleClientSubmit = async (payload) => {
        try {
            setSaving(true);
            if (payload.id || selectedClient) {
                const clientId = payload.id || selectedClient.id;
                const updated = await updateClient(clientId, payload);
                setClients((prev) => prev.map((client) => (client.id === clientId ? updated : client)));
                notify("success", "Client mis à jour avec succès.");
            } else {
                const created = await createClient(payload);
                setClients((prev) => [created, ...prev]);
                notify("success", "Client créé.");
            }
            setSelectedClient(null);
        } catch (error) {
            notify("error", "Impossible d'enregistrer le client.");
        } finally {
            setSaving(false);
        }
    };

    const handleClientDelete = async (clientId) => {
        if (!window.confirm("Supprimer ce client ?")) return;
        try {
            await deleteClient(clientId);
            setClients((prev) => prev.filter((client) => client.id !== clientId));
            notify("success", "Client supprimé.");
        } catch (error) {
            notify("error", "Suppression impossible (client lié à des polices ?)");
        }
    };

    const handlePolicySubmit = async (payload) => {
        try {
            setSaving(true);
            if (payload.id || selectedPolicy) {
                const policyId = payload.id || selectedPolicy.id;
                const updated = await updatePolicy(policyId, payload);
                setPolicies((prev) => prev.map((policy) => (policy.id === policyId ? updated : policy)));
                notify("success", "Police mise à jour.");
            } else {
                const created = await createPolicy(payload);
                setPolicies((prev) => [created, ...prev]);
                notify("success", "Police créée.");
            }
            setSelectedPolicy(null);
            loadData();
        } catch (error) {
            notify("error", "Impossible d'enregistrer la police.");
        } finally {
            setSaving(false);
        }
    };

    const handlePolicyDelete = async (policyId) => {
        if (!window.confirm("Supprimer cette police ?")) return;
        try {
            await deletePolicy(policyId);
            setPolicies((prev) => prev.filter((policy) => policy.id !== policyId));
            notify("success", "Police supprimée.");
        } catch (error) {
            notify("error", "Suppression impossible.");
        }
    };

    return (
        <div className="app-shell">
            <Notification type={notification.type} message={notification.message} />
            {loading && <Loader />}
            <header className="hero">
                <div>
                    <p className="eyebrow">INTIA Assurance · Pilotage 360°</p>
                    <h1>
                        Consolidez les données clients et polices
                        <span> depuis Douala et Yaoundé.</span>
                    </h1>
                    <p>
                        Cette plateforme vous aide à suivre les succursales, orchestrer les activités commerciales et
                        réduire les tâches manuelles en centralisant les opérations critiques.
                    </p>
                    <div className="hero-actions">
                        <button className="primary-btn" onClick={loadData}>
                            <FaSyncAlt /> Rafraîchir les données
                        </button>
                        <button className="ghost-btn" onClick={() => window.open("http://localhost:8000/admin/", "_blank")}>
                            Accéder à l’admin Django
                        </button>
                    </div>
                </div>
                <div className="hero-card">
                    <p>Résumé en temps réel</p>
                    <h2>{dashboard ? dashboard.clients : "--"} clients actifs</h2>
                    <h3>{policyTotals.premium} FCFA de primes</h3>
                    <span>{dashboard ? dashboard.active_policies : "--"} polices actives</span>
                </div>
            </header>

            <section className="kpi-grid">
                <KpiCard icon={<FaUsers />} label="Clients" value={dashboard ? dashboard.clients : "..."} color="#6366f1" />
                <KpiCard
                    icon={<FaShieldAlt />}
                    label="Polices actives"
                    value={dashboard ? dashboard.active_policies : "..."}
                    color="#0ea5e9"
                />
                <KpiCard
                    icon={<FaChartLine />}
                    label="Primes collectées"
                    value={`${policyTotals.premium} FCFA`}
                    color="#f97316"
                />
                <KpiCard icon={<FaShieldAlt />} label="Polices" value={dashboard ? dashboard.policies : "..."} color="#0f766e" />
            </section>

            <section className="grid-2">
                <ClientForm
                    branches={branches}
                    onSubmit={handleClientSubmit}
                    selectedClient={selectedClient}
                    isLoading={saving}
                />
                <PolicyForm
                    branches={branches}
                    clients={clients}
                    onSubmit={handlePolicySubmit}
                    selectedPolicy={selectedPolicy}
                    isLoading={saving}
                />
            </section>

            <section className="grid-2">
                <div className="card">
                    <div className="section-header">
                        <h3>Clients</h3>
                    </div>
                    <ClientTable clients={clients} onEdit={setSelectedClient} onDelete={handleClientDelete} />
                </div>
                <div className="card">
                    <div className="section-header">
                        <h3>Polices</h3>
                    </div>
                    <PolicyTable policies={policies} onEdit={setSelectedPolicy} onDelete={handlePolicyDelete} />
                </div>
            </section>

            <section className="card">
                <div className="section-header">
                    <h3>Distribution des primes</h3>
                </div>
                <PremiumChart policies={policies} />
            </section>

            <footer>
                <p>© {new Date().getFullYear()} INTIA Assurance · Solution développée pour le test technique.</p>
            </footer>
        </div>
    );
}

export default App;
