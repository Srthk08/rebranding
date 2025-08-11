import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import playerImg from '../assets/rebranding.svg'; // Enhanced image
import { toast } from 'react-hot-toast';

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  padding-top: 70px; // for navbar
  padding-bottom: 60px; // for footer
`;
const Left = styled.div`
  flex: 1;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
`;
const Img = styled.img`
  width: 320px;
  margin: 2rem 0;
`;
const Right = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: ${({ theme }) => theme.colors.background};
  padding: 2rem;
`;
const Title = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;
const Subtitle = styled.p`
  color: #888;
  margin-bottom: 2rem;
`;
const Form = styled.form`
  width: 100%;
  max-width: 350px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  font-size: 1rem;
`;
const Button = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 1rem;
  transition: background 0.2s;
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
  }
`;
const LinkRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  margin-top: 0.5rem;
`;
const Disclaimer = styled.p`
  font-size: 0.85rem;
  color: #e0e0e0;
  margin-top: 2rem;
  text-align: center;
`;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <Container>
        <Left>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '1rem', textAlign: 'center' }}>
            Get Rebranded Neutro Player APK
          </h1>
          <p style={{ textAlign: 'center', maxWidth: 400 }}>
            The latest version directly from developers. stop losing your users and get rid of illegally cracked buggy rebranded app from cheap rebranders.
          </p>
          <Img src={playerImg} alt="Player APK" />
          <Disclaimer>
            <b>Disclaimer:</b> we are only providing the app development service and haave no any kind of connection for content: we are not responsible for any kind of use of developed app. Use it only according to the local laws in your country.
          </Disclaimer>
        </Left>
        <Right>
          <Title>Welcome Back!</Title>
          <Subtitle>Enter Your Credentials to access your account</Subtitle>
          <Form onSubmit={handleSubmit}>
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            {error && <div style={{ color: 'red', fontSize: '0.95rem' }}>{error}</div>}
            <Button type="submit">Log In</Button>
          </Form>
          <LinkRow>
            <Link to="/forgot-password">Forgot Password?</Link>
            <span>
              Don't have an account? <Link to="/signup">sign Up</Link>
            </span>
          </LinkRow>
        </Right>
      </Container>
      <Footer />
    </>
  );
};

export default Login;
