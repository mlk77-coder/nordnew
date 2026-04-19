import { Fragment, lazy, ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { RequireSuperAdmin } from "./pages/SuperAdmin/RequireSuperAdmin";
import SuperAdminLayout from "./pages/SuperAdmin/SuperAdminLayout";
import SuperAdminDashboard from "./pages/SuperAdmin/SuperAdminDashboard";
import SuperAdminCompanies from "./pages/SuperAdmin/SuperAdminCompanies";
import SuperAdminCompanyDetail from "./pages/SuperAdmin/SuperAdminCompanyDetail";
import SuperAdminRequests from "./pages/SuperAdmin/SuperAdminRequests";
import SuperAdminAnalytics from "./pages/SuperAdmin/SuperAdminAnalytics";
import { useToken } from "./context/TokenContext";
import { links } from "./data/Sidebar";
import PanelLayout from "./layouts/PanelLayout";
import { LinkType } from "./types/Sidebar";
import { Token } from "./types/Token";
import SDSCatalog from "./pages/SDSCatalog";

const Form = lazy(() => import("./components/Form"));
const Home = lazy(() => import("./components/Home"));
const Links = lazy(() => import("./components/Links"));
const List = lazy(() => import("./components/List"));
const View = lazy(() => import("./components/View"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ForgetPassword = lazy(() => import("./pages/ForgetPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const MicrosoftCallback = lazy(() => import("./pages/MicrosoftCallback"));

const App = () => {
  const { token, decodedToken } = useToken();

  return (
    <Routes>
      <Route
        path="/auth/login"
        element={token ? <Navigate to="/" /> : <Login />}
      />
      <Route
        path="/auth/register"
        element={token ? <Navigate to="/" /> : <Register />}
      />
      <Route
        path="/auth/forget-password"
        element={token ? <Navigate to="/" /> : <ForgetPassword />}
      />
      <Route
        path="/auth/reset-password/:token"
        element={token ? <Navigate to="/" /> : <ResetPassword />}
      />
      <Route
        path="/auth/microsoft/success"
        element={<MicrosoftCallback />}
      />
      <Route
        path="/super-admin"
        element={
          <RequireSuperAdmin>
            <SuperAdminLayout />
          </RequireSuperAdmin>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<SuperAdminDashboard />} />
        <Route path="companies" element={<SuperAdminCompanies />} />
        <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
        <Route path="requests" element={<SuperAdminRequests />} />
        <Route path="analytics" element={<SuperAdminAnalytics />} />
      </Route>
      <Route path="/sds-catalog/:projectId" element={<SDSCatalog />} />
      <Route
        path="/entrance-log"
        element={
          token ? (
            <Navigate to="/employee-portal" replace />
          ) : (
            <Navigate to="/auth/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
      {renderRoutes(links, token, decodedToken)}
    </Routes>
  );
};

const renderRoutes = (
  routes: LinkType[],
  token: string | null,
  decodedToken: Token,
): ReactNode => {
  return routes.map(
    (
      { href, type, links, component, permissions, hasNoLayout, ...route },
      i,
    ) => {
      if (!type) return null;
      if (permissions && !permissions.includes(decodedToken.role)) return null;

      const content =
        type == "home" ? (
          <Home />
        ) : type == "form" || type == "edit" ? (
          <Form />
        ) : type == "list" ? (
          <List />
        ) : type == "links" ? (
          <Links />
        ) : type == "view" ? (
          <View />
        ) : (
          component
        );

      const routePath =
        href === "/employee-portal" ? "/employee-portal/*" : href;

      return (
        <Fragment key={i}>
          <Route
            key={i}
            path={routePath}
            element={
              token ? (
                hasNoLayout ? (
                  content
                ) : (
                  <PanelLayout>
                    {route.layout ? (
                      <route.layout>{content}</route.layout>
                    ) : (
                      content
                    )}
                  </PanelLayout>
                )
              ) : (
                <Navigate to={"/auth/login"} />
              )
            }
          ></Route>
          {links && renderRoutes(links, token, decodedToken)}
        </Fragment>
      );
    },
  );
};

export default App;
