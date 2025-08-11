import React from 'react';
import styled from 'styled-components';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';

const SidebarContainer = styled.div`
  position: fixed;
  left: 0;
  top: 70px;
  width: 220px;
  height: calc(100vh - 70px);
  background: #fff;
  box-shadow: 2px 0 10px rgba(0,0,0,0.1);
  z-index: 100;
  overflow-y: auto;
`;

const NavMenu = styled.nav`
  padding: 2rem 0;
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  color: #222b45;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.18s;
  border-left: 3px solid transparent;
  
  &:hover {
    background: #f8f9fa;
    color: #007bff;
    border-left-color: #007bff;
  }
  
  &.active {
    background: #e3f2fd;
    color: #007bff;
    border-left-color: #007bff;
  }
`;

const NavIcon = styled.span`
  font-size: 1.2rem;
  width: 24px;
  text-align: center;
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  color: #dc3545;
  background: none;
  border: none;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s;
  width: 100%;
  text-align: left;
  border-left: 3px solid transparent;
  
  &:hover {
    background: #fff5f5;
    color: #c82333;
    border-left-color: #dc3545;
  }
`;

const Sidebar = () => {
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
    <SidebarContainer>
      <NavMenu>
        <NavItem to="/dashboard">
          <NavIcon>🏠</NavIcon>
          Home
        </NavItem>
        
        <NavItem to="/billing">
          <NavIcon>💳</NavIcon>
          My Billing
        </NavItem>
        
        <NavItem to="/settings">
          <NavIcon>⚙️</NavIcon>
          Settings
        </NavItem>
        
        <NavItem to="/help">
          <NavIcon>❓</NavIcon>
          Help
        </NavItem>
        
        <LogoutButton onClick={handleLogout}>
          <NavIcon>🚪</NavIcon>
          Log Out
        </LogoutButton>
      </NavMenu>
    </SidebarContainer>
  );
};

export default Sidebar;
