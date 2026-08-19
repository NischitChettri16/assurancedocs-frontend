import DashboardLayout from "@/components/dashboard/dashboard-layout";

import BillingHeader from "@/components/billing/billing-header";
import StripeBanner from "@/components/billing/stripe-banner";
import CurrentPlanCard from "@/components/billing/current-plan-card";
import PricingPlans from "@/components/billing/pricing-plans";
import UsageStats from "@/components/billing/usage-stats";
import PaymentMethodCard from "@/components/billing/payment-method-card";
import BillingHistoryTable from "@/components/billing/billing-history-table";

export default function BillingPage() {
return ( <DashboardLayout>


  <BillingHeader />

  <StripeBanner />

  <div className="mt-8 grid gap-8 lg:grid-cols-3">

    <div className="lg:col-span-2">

      <CurrentPlanCard />

    </div>

    <div>

      <UsageStats />

    </div>

  </div>

  <PricingPlans />

  <div className="mt-8 grid gap-8 lg:grid-cols-2">

    <PaymentMethodCard />

    <BillingHistoryTable />

  </div>

</DashboardLayout>


);
}
