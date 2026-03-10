import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../redux/slices/authSlice";
import {
  RegisterContainer, RegisterCard, RegisterTitle, RegisterFormStyled,
  FormGroup, Label, Input, RegisterButton, RegisterFooter,
  FooterText, FooterLink, ErrorMessage
} from "./style";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    if (registered && !loading && !error) {
      navigate("/");
    }
  }, [registered, loading, error, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return;
    }

    const resultAction = await dispatch(
      registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })
    );

    if (registerUser.fulfilled.match(resultAction)) {
      setRegistered(true);
    }
  };

  return (
    <RegisterContainer>
      <RegisterCard>
        <RegisterTitle>Crear Cuenta</RegisterTitle>
        {error && <ErrorMessage>{JSON.stringify(error)}</ErrorMessage>}
        <RegisterFormStyled onSubmit={handleSubmit}>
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
            <Label htmlFor="email">Correo</Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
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

          <FormGroup>
            <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
            <Input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </FormGroup>

          <RegisterButton type="submit" disabled={loading}>
            {loading ? "Registrando..." : "Registrarse"}
          </RegisterButton>

          <RegisterFooter>
            <FooterText>
              ¿Ya tienes una cuenta?{" "}
              <FooterLink onClick={() => navigate("/")}>
                Iniciar Sesión
              </FooterLink>
            </FooterText>
          </RegisterFooter>
        </RegisterFormStyled>
      </RegisterCard>
    </RegisterContainer>
  );
};

export default Register;