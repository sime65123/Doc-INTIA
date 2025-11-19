import PropTypes from "prop-types";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

function PremiumChart({ policies }) {
    const dataset = policies.map((policy) => ({
        name: policy.client_detail.last_name,
        premium: Number(policy.premium_amount),
    }));

    if (!dataset.length) {
        return <p className="empty-state">Pas assez de données pour afficher le graphique.</p>;
    }

    return (
        <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={dataset}>
                    <defs>
                        <linearGradient id="colorPremium" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${Number(value).toLocaleString()} FCFA`} />
                    <Area type="monotone" dataKey="premium" stroke="#0284c7" fillOpacity={1} fill="url(#colorPremium)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

PremiumChart.propTypes = {
    policies: PropTypes.array.isRequired,
};

export default PremiumChart;

