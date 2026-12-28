// Temporary demo auth. The real AuthContext is written in Class 17.
const demoUser = {
  name: "Demo Founder",
  email: "founder@agency.com",
  role: "agency_owner",
  plan: "free",
  workspaceId: "WS-DEMO",
  token: "demo",
};

export const AuthProvider = ({ children }) => children;

export const useAuth = () => ({
  user: demoUser,
  loading: false,
  login: () => {},
  logout: () => {},
  upgradePlan: () => {},
});
