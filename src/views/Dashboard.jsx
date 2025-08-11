import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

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

const Stepper = styled.div`
  display: flex;
  align-items: center;
  gap: 2.5rem;
  margin-bottom: 2.5rem;
`;

const Step = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  color: ${({ active, completed, theme }) => 
    completed ? '#4caf50' : active ? theme.colors.primary : '#b0b0b0'};
`;

const StepCircle = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ active, completed, theme }) => 
    completed ? '#4caf50' : active ? theme.colors.primary : '#e6e6e6'};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-bottom: 0.3rem;
  font-size: 0.8rem;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
  padding: 2.5rem 2rem;
  margin-top: 1.5rem;
`;

const UploadBox = styled.div`
  border: 2px dashed #b0b0b0;
  border-radius: 16px;
  padding: 2rem 1.5rem;
  text-align: center;
  margin-bottom: 2rem;
  background: #f9fbfd;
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
  background: ${({ theme, secondary }) => secondary ? '#fff' : theme.colors.primary};
  color: ${({ secondary, theme }) => secondary ? theme.colors.primary : '#fff'};
  border: ${({ secondary, theme }) => secondary ? `1.5px solid ${theme.colors.primary}` : 'none'};
  border-radius: 8px;
  padding: 0.9rem 2.5rem;
  font-size: 1.15rem;
  font-weight: 600;
  margin: 0 0.5rem;
  cursor: pointer;
  transition: all 0.18s;
  &:hover {
    background: ${({ secondary, theme }) => secondary ? theme.colors.primary : theme.colors.accent};
    color: #fff;
  }
`;

const PlanCard = styled.div`
  background: #fff;
  border: 2px solid ${({ selected, theme }) => selected ? theme.colors.primary : '#e6e6e6'};
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.18s;
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const PlanToggle = styled.div`
  display: flex;
  background: #f0f0f0;
  border-radius: 8px;
  padding: 0.3rem;
  margin-bottom: 2rem;
  width: fit-content;
`;

const ToggleOption = styled.button`
  background: ${({ active, theme }) => active ? theme.colors.primary : 'transparent'};
  color: ${({ active }) => active ? '#fff' : '#222b45'};
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
`;

const PortalItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  margin-left: 0.5rem;
  color: ${({ color }) => color || '#007bff'};
`;

const steps = [
  { id: 'upload', label: 'Upload File', status: 'In Progress' },
  { id: 'portals', label: 'Add XC/XUI Portals', status: 'Pending' },
  { id: 'plan', label: 'Select Plan', status: 'Pending' },
  { id: 'request', label: 'Request App', status: 'Pending' }
];

const plans = [
  {
    id: 'standard',
    name: 'Standard',
    price: 99,
    features: [
      'Name, Logo Rebrand',
      'Background/Theme image Customization',
      '2 DNS/Portals',
      'Free Pane/DNS controller to change DNS anytime'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 299,
    features: [
      'Everything in Standard Plan Plus:',
      'Intro Video Integration (video on app launch)',
      'Unlimited DNS/Portal Addresses',
      '2 DNS/Portals',
      'Future Update in 19 GBP only'
    ]
  },
  {
    id: 'pro-gold',
    name: 'Pro Gold',
    price: 449,
    features: [
      'Everything in Gold Plan Plus:',
      'Lifetime free app updates on app new version launch, no cost at all'
    ]
  }
];

const Dashboard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [file, setFile] = useState(null);
  const [portals, setPortals] = useState(['https://myportal.com:8080']);
  const [newPortal, setNewPortal] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('standard');
  const [planDuration, setPlanDuration] = useState('lifetime');
  const [appName, setAppName] = useState('Master Sony App');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const addPortal = () => {
    if (newPortal && portals.length < 2) {
      setPortals([...portals, newPortal]);
      setNewPortal('');
    }
  };

  const removePortal = (index) => {
    setPortals(portals.filter((_, i) => i !== index));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      // Update step status
      steps[currentStep].status = 'Completed';
      steps[currentStep + 1].status = 'In Progress';
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Card>
            <h3 style={{ fontWeight: 600, fontSize: '1.15rem', marginBottom: 8 }}>
              Upload App Logo & etc
            </h3>
            <p style={{ color: '#888', fontSize: '0.98rem', marginBottom: 24 }}>
              Please enter below details and move ahead for process
            </p>
            <div style={{ display: 'flex', gap: '2.5rem' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, marginBottom: 8 }}>
                  App Logo <span style={{ color: 'red' }}>*</span>
                </div>
                <UploadBox>
                  <div style={{ fontSize: '2.2rem', color: '#b0b0b0' }}>☁️</div>
                  <div>Drag And Drop Image</div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    id="logo-upload"
                  />
                  <label htmlFor="logo-upload" style={{ cursor: 'pointer', color: '#007bff', fontWeight: 600 }}>
                    Browser File
                  </label>
                  {file && <div style={{ marginTop: 10, color: '#007bff' }}>{file.name}</div>}
                </UploadBox>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, marginBottom: 8 }}>Logo Preview Image</div>
                <div style={{ background: '#e6e6e6', borderRadius: 12, width: 220, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  Logo add here
                </div>
                <div style={{ background: '#e6e6e6', borderRadius: 12, width: 220, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  Logo add here
                </div>
                <div style={{ background: '#e6e6e6', borderRadius: 12, width: 220, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Logo add here
                </div>
              </div>
            </div>
            <Button onClick={nextStep}>Next</Button>
          </Card>
        );

      case 1:
        return (
          <Card>
            <h3 style={{ fontWeight: 600, fontSize: '1.15rem', marginBottom: 8 }}>
              Add XC/XUI
            </h3>
            <p style={{ color: '#888', fontSize: '0.98rem', marginBottom: 24 }}>
              Please enter below details and move ahead for process
            </p>
            <div style={{ display: 'flex', gap: '2.5rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontWeight: 500, marginBottom: 8, display: 'block' }}>
                  Portal Address
                </label>
                <Input
                  type="text"
                  placeholder="https://myportal.com:8080"
                  value={newPortal}
                  onChange={(e) => setNewPortal(e.target.value)}
                />
                <div style={{ textAlign: 'right', color: '#888', fontSize: '0.9rem' }}>
                  Max allowed: {portals.length}/2
                </div>
                <Button onClick={addPortal} disabled={portals.length >= 2 || !newPortal}>
                  Submit
                </Button>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: 500, marginBottom: 16 }}>Old Portal</h4>
                {portals.map((portal, index) => (
                  <PortalItem key={index}>
                    <span>{portal}</span>
                    <div>
                      <ActionButton color="#007bff">✏️</ActionButton>
                      <ActionButton color="#ff3860" onClick={() => removePortal(index)}>🗑️</ActionButton>
                    </div>
                  </PortalItem>
                ))}
              </div>
            </div>
            <div style={{ marginTop: 2 }}>
              <Button secondary onClick={prevStep}>Back</Button>
              <Button onClick={nextStep}>Next</Button>
            </div>
          </Card>
        );

      case 2:
        return (
          <Card>
            <h3 style={{ fontWeight: 600, fontSize: '1.15rem', marginBottom: 8 }}>
              Select Plan and pay it
            </h3>
            <p style={{ color: '#888', fontSize: '0.98rem', marginBottom: 24 }}>
              please select any one plan and pay it
            </p>
            
            <PlanToggle>
              <ToggleOption
                active={planDuration === 'lifetime'}
                onClick={() => setPlanDuration('lifetime')}
              >
                Lifetime
              </ToggleOption>
              <ToggleOption
                active={planDuration === 'monthly'}
                onClick={() => setPlanDuration('monthly')}
              >
                Monthly
              </ToggleOption>
            </PlanToggle>

            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
              {plans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  selected={selectedPlan === plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  style={{ flex: 1, maxWidth: 300 }}
                >
                  <h4 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                    {plan.name}
                  </h4>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#007bff', marginBottom: '1.5rem' }}>
                    ${plan.price}
                  </div>
                  <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
                    {plan.features.map((feature, index) => (
                      <li key={index} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                        <span style={{ color: '#4caf50', marginRight: '0.5rem' }}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    style={{ marginTop: '1.5rem', width: '100%' }}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    Get Started
                  </Button>
                </PlanCard>
              ))}
            </div>

            <div style={{ marginTop: 2 }}>
              <Button secondary onClick={prevStep}>Back</Button>
              <Button onClick={nextStep}>Next</Button>
            </div>
          </Card>
        );

      case 3:
        return (
          <Card>
            <h3 style={{ fontWeight: 600, fontSize: '1.15rem', marginBottom: 8 }}>
              Request App
            </h3>
            <p style={{ color: '#888', fontSize: '0.98rem', marginBottom: 24 }}>
              Review your selections and submit your request
            </p>
            
            <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: 12, marginBottom: '2rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Summary</h4>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>App Name:</strong> {appName}
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>Selected Plan:</strong> {plans.find(p => p.id === selectedPlan)?.name} - ${plans.find(p => p.id === selectedPlan)?.price}
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>Duration:</strong> {planDuration}
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>Portals:</strong> {portals.length} configured
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Button style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}>
                Submit Request
              </Button>
            </div>

            <div style={{ marginTop: 2 }}>
              <Button secondary onClick={prevStep}>Back</Button>
            </div>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <TopNav />
      <Wrapper>
        <Sidebar />
        <Main>
          <Stepper>
            {steps.map((step, idx) => (
              <Step key={step.id} active={idx === currentStep} completed={idx < currentStep}>
                <StepCircle active={idx === currentStep} completed={idx < currentStep}>
                  {idx < currentStep ? '✓' : `STEP ${idx + 1}`}
                </StepCircle>
                <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{step.label}</div>
                <div style={{ fontSize: '0.9rem', color: idx === currentStep ? '#007bff' : idx < currentStep ? '#4caf50' : '#b0b0b0' }}>
                  {idx < currentStep ? 'Completed' : step.status}
                </div>
              </Step>
            ))}
          </Stepper>
          
          <h2 style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: '1.2rem', color: '#222b45' }}>
            {appName} <span style={{ fontSize: '1.1rem', cursor: 'pointer' }}>✏️</span>
          </h2>
          
          {renderStep()}
        </Main>
      </Wrapper>
      <Footer />
    </>
  );
};

export default Dashboard;
