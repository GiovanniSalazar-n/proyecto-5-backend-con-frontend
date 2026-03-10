import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../redux/slices/authSlice";
import {
  ErrorMessage, FormGroup, Label, LoginCard, LoginContainer, LoginFormStyled,
  Input, LoginButton, LoginFooter, FooterLink, FooterText, LoginTitle
} from "./style";

const Login = () => {
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/store");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      return;
    }

    dispatch(loginUser(formData));
  };

  return (
    <LoginContainer>
      <LoginCard>
        <LoginTitle>Iniciar Sesión</LoginTitle>
        {error && <ErrorMessage>{JSON.stringify(error)}</ErrorMessage>}
        <LoginFormStyled onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="username">Nombre de usuario</Label>
            <Input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="password">Contraseña</Label>
            <Input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </FormGroup>

          <LoginButton type="submit" disabled={loading}>
            {loading ? "Cargando..." : "Ingresar"}
          </LoginButton>

          <LoginFooter>
            <FooterText>
              ¿No tienes una cuenta?{" "}
              <FooterLink onClick={() => navigate("/register")}>
                Regístrate
              </FooterLink>
            </FooterText>
          </LoginFooter>
        </LoginFormStyled>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;