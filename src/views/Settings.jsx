import React, { useState } from 'react';
import styled from 'styled-components';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f4f8fb;
  padding-top: 70px;
  padding-bottom: 60px;
`;

const Main = styled.div`
  margin-left: 220px;
  flex: 1;
  padding: 2.5rem 2.5rem 0 2.5rem;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
  padding: 2.5rem 2rem;
  margin-bottom: 2rem;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #222b45;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  background: #007bff;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
  &:hover {
    background: #0056b3;
  }
`;

const Toggle = styled.label`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
`;

const ToggleSwitch = styled.input`
  position: relative;
  width: 50px;
  height: 24px;
  appearance: none;
  background: #ccc;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.3s;
  
  &:checked {
    background: #007bff;
  }
  
  &::before {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #fff;
    top: 2px;
    left: 2px;
    transition: left 0.3s;
  }
  
  &:checked::before {
    left: 28px;
  }
`;

const Settings = () => {
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567'
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    marketing: false
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: '24h'
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // Handle profile update logic
    console.log('Profile updated:', profile);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    // Handle password change logic
    console.log('Password changed');
  };

  return (
    <>
      <TopNav />
      <Wrapper>
        <Sidebar />
        <Main>
          <Title>Settings</Title>
          
          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Profile Information
            </h3>
            <form onSubmit={handleProfileUpdate}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    First Name
                  </label>
                  <Input
                    type="text"
                    value={profile.firstName}
                    onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    Last Name
                  </label>
                  <Input
                    type="text"
                    value={profile.lastName}
                    onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                  />
                </div>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Email Address
                </label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Phone Number
                </label>
                <Input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                />
              </div>
              <Button type="submit">Update Profile</Button>
            </form>
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Change Password
            </h3>
            <form onSubmit={handlePasswordChange}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Current Password
                </label>
                <Input type="password" placeholder="Enter current password" />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  New Password
                </label>
                <Input type="password" placeholder="Enter new password" />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Confirm New Password
                </label>
                <Input type="password" placeholder="Confirm new password" />
              </div>
              <Button type="submit">Change Password</Button>
            </form>
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Notification Preferences
            </h3>
            <Toggle>
              <ToggleSwitch
                type="checkbox"
                checked={notifications.email}
                onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
              />
              <span>Email Notifications</span>
            </Toggle>
            <Toggle>
              <ToggleSwitch
                type="checkbox"
                checked={notifications.sms}
                onChange={(e) => setNotifications({...notifications, sms: e.target.checked})}
              />
              <span>SMS Notifications</span>
            </Toggle>
            <Toggle>
              <ToggleSwitch
                type="checkbox"
                checked={notifications.push}
                onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
              />
              <span>Push Notifications</span>
            </Toggle>
            <Toggle>
              <ToggleSwitch
                type="checkbox"
                checked={notifications.marketing}
                onChange={(e) => setNotifications({...notifications, marketing: e.target.checked})}
              />
              <span>Marketing Communications</span>
            </Toggle>
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Security Settings
            </h3>
            <Toggle>
              <ToggleSwitch
                type="checkbox"
                checked={security.twoFactor}
                onChange={(e) => setSecurity({...security, twoFactor: e.target.checked})}
              />
              <span>Two-Factor Authentication</span>
            </Toggle>
            <Toggle>
              <ToggleSwitch
                type="checkbox"
                checked={security.loginAlerts}
                onChange={(e) => setSecurity({...security, loginAlerts: e.target.checked})}
              />
              <span>Login Alerts</span>
            </Toggle>
            <div style={{ marginTop: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Session Timeout
              </label>
              <select 
                value={security.sessionTimeout}
                onChange={(e) => setSecurity({...security, sessionTimeout: e.target.value})}
                style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #e6e6e6', width: '200px' }}
              >
                <option value="1h">1 Hour</option>
                <option value="8h">8 Hours</option>
                <option value="24h">24 Hours</option>
                <option value="7d">7 Days</option>
              </select>
            </div>
          </Card>
        </Main>
      </Wrapper>
      <Footer />
    </>
  );
};

export default Settings;
