import { DashboardLayout } from "@/components/DashboardLayout";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    features: ["500 lead searches/mo", "100 saved leads", "50 AI messages", "1 campaign", "Email support"],
    current: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    features: ["5,000 lead searches/mo", "1,000 saved leads", "500 AI messages", "10 campaigns", "Priority support", "Analytics dashboard"],
    current: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    features: ["Unlimited searches", "Unlimited saved leads", "Unlimited AI messages", "Unlimited campaigns", "Dedicated support", "Custom integrations", "API access"],
    current: false,
  },
];

const Billing = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Billing</h1>
          <p className="text-muted-foreground mt-1">Manage your subscription and usage.</p>
        </div>

        {/* Current Plan */}
        <div className="card-premium p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Current Plan</p>
              <p className="text-2xl font-bold text-foreground mt-1">Professional</p>
              <p className="text-sm text-muted-foreground mt-1">Renews on April 15, 2025</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Usage this period</p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-32 text-left">Searches</span>
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "64%" }} />
                  </div>
                  <span className="text-sm text-foreground font-medium">3,200 / 5,000</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-32 text-left">AI Messages</span>
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "45%" }} />
                  </div>
                  <span className="text-sm text-foreground font-medium">225 / 500</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card-premium p-6 relative ${
                plan.current ? "ring-2 ring-primary" : ""
              }`}
            >
              {plan.current && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge-status bg-primary text-primary-foreground px-3 py-1">
                  Current Plan
                </span>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full mt-6 ${plan.current ? "btn-secondary" : "btn-primary"} flex items-center justify-center gap-2`}
              >
                {plan.current ? "Current Plan" : (
                  <><Zap className="w-4 h-4" /> Upgrade</>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button className="btn-secondary text-sm">Cancel Subscription</button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Billing;
