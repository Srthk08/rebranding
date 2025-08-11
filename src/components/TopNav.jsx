import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  z-index: 1000;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #007bff;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #222b45;
  font-weight: 500;
  transition: color 0.18s;
  
  &:hover {
    color: #007bff;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  background: #007bff;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  cursor: pointer;
`;

const LanguageSelect = styled.select`
  padding: 0.5rem;
  border: 1px solid #e6e6e6;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
`;

const TelegramButton = styled.button`
  background: #0088cc;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.18s;
  
  &:hover {
    background: #006699;
  }
`;

const TopNav = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <Nav>
      <Logo>Rebranded</Logo>
      
      <NavLinks>
        <NavLink to="/pricing">Pricing</NavLink>
        <NavLink to="/faqs">FAQ's</NavLink>
        <NavLink to="/contact-us">Contact Us</NavLink>
        <NavLink to="/how-it-works">How it works</NavLink>
        <NavLink to="/free-trials">Free trials</NavLink>
      </NavLinks>
      
      <RightSection>
        <LanguageSelect defaultValue="en">
          <option value="en">EN</option>
          <option value="es">ES</option>
          <option value="fr">FR</option>
        </LanguageSelect>
        
        <TelegramButton onClick={() => window.open('https://t.me/rebranded_support')}>
          📱 Telegram
        </TelegramButton>
        
        <UserAvatar onClick={handleLogout}>
          👤
        </UserAvatar>
      </RightSection>
    </Nav>
  );
};

export default TopNav;
