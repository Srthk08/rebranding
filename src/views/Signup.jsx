import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../services/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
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
const CheckboxRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
`;
const RecaptchaBox = styled.div`
  background: #f0f0f0;
  border-radius: 8px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem 0;
  color: #888;
`;
const Disclaimer = styled.p`
  font-size: 0.85rem;
  color: #e0e0e0;
  margin-top: 2rem;
  text-align: center;
`;
const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;
const ModalBox = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.18);
  padding: 2.5rem 2rem 2rem 2rem;
  min-width: 320px;
  text-align: center;
`;
const ModalButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  margin-top: 1.5rem;
  cursor: pointer;
  transition: background 0.18s;
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
  }
`;

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [appName, setAppName] = useState('');
  const [agree, setAgree] = useState(false);
  const [news, setNews] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
  
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
  
    if (!agree) {
      setError('You must agree to the terms and conditions');
      return;
    }
  
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      toast.success('Signup successful! Redirecting to login...');
      navigate('/');
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        email,
        appName,
        news,
        createdAt: new Date(),
      });
  
      // Show toast
      toast.success('Signup successful! Redirecting to login...');
  
      // Delay redirect
      setTimeout(() => {
        navigate('/');
      }, 2000);
  
      //  OPTIONAL: If you want to show modal as well, keep this
      // setShowSuccess(true); // Use either modal or toast+redirect
  
    } catch (err) {
      setError(err.message);
    }
  };
  

  return (
    <>
      <Navbar />
      {showSuccess && (
        <ModalOverlay>
          <ModalBox>
            <h2>Signup Successful!</h2>
            <p>Your account has been created. Please login to continue.</p>
            <ModalButton onClick={() => navigate('/')}>Go to Login</ModalButton>
          </ModalBox>
        </ModalOverlay>
      )}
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
          <Title>Sign Up</Title>
          <Subtitle>Kindly fill in your details to be part of the Rebranded</Subtitle>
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
            <Input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
            />
            <Input
              type="text"
              placeholder="Enter Your App Name"
              value={appName}
              onChange={e => setAppName(e.target.value)}
              required
            />
            {error && <div style={{ color: 'red', fontSize: '0.95rem' }}>{error}</div>}
            <Button type="submit">Sign Up</Button>
          </Form>
          <div style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
            Already have an account? <Link to="/">sign In</Link>
          </div>
        </Right>
      </Container>
      <Footer />
    </>
  );
};

export default Signup;
