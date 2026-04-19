import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useToken } from "../context/TokenContext";

const Logout = () => {
  const { setToken, setActiveProject } = useToken();
  const navigate = useNavigate();
  useEffect(() => {
    setToken(null);
    setActiveProject(null);
    navigate("/auth/login");
  }, [setToken, setActiveProject, navigate]);

  return <></>;
};

export default Logout;
