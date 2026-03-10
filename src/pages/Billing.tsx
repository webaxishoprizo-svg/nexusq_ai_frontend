import { DashboardLayout } from "@/components/DashboardLayout";
import { CreditCard, Zap, Check, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { billingApi } from "@/api";

const Billing = () => {
  const { data: subscription, isLoading } = useQuery({
    queryKey: ['subscription'],
    queryFn: billingApi.getSubscription,
  });

  const plans = [
    { name: "Starter", price: "$29", features: ["500 Lead Searches", "200 AI Messages", "Basic Analytics"] },
    { name: "Growth", price: "$79", features: ["2,000 Lead Searches", "1,000 AI Messages", "Advanced Analytics", "Campaign Management"] },
    { name: "Agency", price: "$199", features: ["Unlimited Searches", "Unlimited AI Messages", "Custom Reports", "Priority Support"] },
  ];

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Billing & Subscription</h1>
          <p className="text-muted-foreground mt-1">Manage your plan and usage limits.</p>
        </div>

        {/* Current Subscription */}
        <div className="card-premium p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Current Plan: {subscription?.plan_name || 'Free'}</h3>
                <p className="text-sm text-muted-foreground">Renewal date: {subscription?.renewal_date ? new Date(subscription.renewal_date).toLocaleDateString() : 'N/A'}</p>
              </div>
            </div>
            <span className="badge-status bg-success/10 text-success">Active</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Search Usage</span>
                <span className="font-medium">{subscription?.search_usage || 0} / {subscription?.search_limit || 100}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${Math.min(((subscription?.search_usage || 0) / (subscription?.search_limit || 100)) * 100, 100)}%` }}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Message Generation</span>
                <span className="font-medium">{subscription?.message_usage || 0} / {subscription?.message_limit || 20}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${Math.min(((subscription?.message_usage || 0) / (subscription?.message_limit || 20)) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Upgrade Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.name} className={`card-premium p-6 flex flex-col ${subscription?.plan_name === plan.name ? 'border-primary ring-1 ring-primary' : ''}`}>
              <div className="mb-6">
                <h4 className="text-lg font-bold">{plan.name}</h4>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">/month</span>
                </div>
              </div>
              <div className="flex-1 space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <button
                className={`w-full py-2.5 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all ${subscription?.plan_name === plan.name ? 'bg-muted text-muted-foreground cursor-default' : 'bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98]'}`}
                disabled={subscription?.plan_name === plan.name}
              >
                {subscription?.plan_name === plan.name ? 'Current Plan' : 'Upgrade Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Billing;
