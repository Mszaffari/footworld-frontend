import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import OrganizerDashboard from "../pages/organizer/OrganizerDashboard";
import TeamDashboard from "../pages/teams/TeamDashboard";
import TournamentPage from "../pages/tournament/TournamentPage";
import FixturesPage from "../pages/fixtures/FixturesPage";
import StandingsPage from "../pages/standings/StandingsPage";
import AnalyticsPage from "../pages/analytics/AnalyticsPage";

import { ROUTES } from "../constants/routes";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.ORGANIZER} element={<OrganizerDashboard />} />
          <Route path={ROUTES.TEAMS} element={<TeamDashboard />} />
          <Route path={ROUTES.TOURNAMENTS} element={<TournamentPage />} />
          <Route path={ROUTES.FIXTURES} element={<FixturesPage />} />
          <Route path={ROUTES.STANDINGS} element={<StandingsPage />} />
          <Route path={ROUTES.ANALYTICS} element={<AnalyticsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;