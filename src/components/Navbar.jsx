import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { signOut } from 'firebase/auth';

const Bar = styled.nav`
  width: 100vw;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.7rem 2.5rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  border-radius: 0 0 18px 18px;
  position: sticky;
  top: 0;
  z-index: 100;
`;
const Logo = styled.div`
  font-size: 2.3rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
const LogoCircle = styled.div`
  width: 40px;
  height: 40px;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.7rem;
  font-weight: 900;
`;
const Menu = styled.ul`
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
`;
const MenuLink = styled(Link)`
  font-size: 1.08rem;
  color: #222b45;
  cursor: pointer;
  border-radius: 6px;
  padding: 0.3rem 0.8rem;
  text-decoration: none;
  transition: background 0.18s, color 0.18s;
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }
`;
const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
const Button = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  margin-left: 0.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
  transition: background 0.18s, color 0.18s;
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    color: #fff;
  }
`;
const OutlinedButton = styled(Button)`
  background: #fff;
  color: ${({ theme }) => theme.colors.primary};
  border: 1.5px solid ${({ theme }) => theme.colors.primary};
  box-shadow: none;
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }
`;
const LangSelect = styled.select`
  border: 1px solid #e6e6e6;
  border-radius: 6px;
  padding: 0.3rem 0.7rem;
  font-size: 1rem;
  background: #fff;
  color: #222b45;
`;

const Navbar = () => {
  const navigate = useNavigate();
  const [user] = useAuthState(auth);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  return (
    <Bar>
      <Logo>
        <LogoCircle>RB</LogoCircle>
        <span style={{fontWeight:800, fontSize:'1.5rem'}}>Rebrand</span>
      </Logo>
      <Menu>
        <li><MenuLink to="/pricing">Pricing</MenuLink></li>
        <li><MenuLink to="/faqs">FAQ's</MenuLink></li>
        <li><MenuLink to="/contact-us">Contact Us</MenuLink></li>
        <li><MenuLink to="/how-it-works">How it works</MenuLink></li>
        <li><MenuLink to="/free-trials">Free trials</MenuLink></li>
      </Menu>
      <Right>
        {user ? (
          <>
            <Button onClick={() => navigate('/dashboard')}>Dashboard</Button>
            <OutlinedButton onClick={handleLogout}>Logout</OutlinedButton>
          </>
        ) : (
          <>
            <Button onClick={() => navigate('/')}>Login</Button>
            <OutlinedButton onClick={() => navigate('/signup')}>Sign Up</OutlinedButton>
          </>
        )}
        <LangSelect>
          <option>EN</option>
          <option>ES</option>
        </LangSelect>
        <OutlinedButton as="a" href="https://t.me/rebranded_support" target="_blank" rel="noopener noreferrer">
          <span role="img" aria-label="telegram">💬</span> Join Telegram
        </OutlinedButton>
      </Right>
    </Bar>
  );
};

export default Navbar;
