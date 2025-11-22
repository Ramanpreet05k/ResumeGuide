import { getIndustryInsights } from "@/actions/dashboard";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import DashboardView from "./_components/dashboard-view";

const IndustryInsightsPage = async () => {
  // 1. Check onboarding status first
  const { isOnboarded } = await getUserOnboardingStatus();

  // 2. Redirect immediately if not onboarded
  // This stops execution before getIndustryInsights() can run with a null industry
  if (!isOnboarded) {
    redirect("/onboarding");
  }

  // 3. ONLY fetch insights if the user is onboarded
  const insights = await getIndustryInsights();

  return (
    <div className="container mx-auto">
      <DashboardView insights={insights} />
    </div>
  );
};

export default IndustryInsightsPage;