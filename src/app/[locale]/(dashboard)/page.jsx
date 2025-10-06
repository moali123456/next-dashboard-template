import { useTranslations } from "next-intl";
import DashboardPage from "./dashboard/page";

export default function HomePage() {
  const t = useTranslations("HomePage");
  return <DashboardPage />;
}
