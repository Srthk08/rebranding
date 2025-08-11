import React, { useState } from 'react';
import styled from 'styled-components';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Container = styled.div`
  min-height: 100vh;
  background: #f4f8fb;
  padding-top: 70px;
  padding-bottom: 60px;
`;

const Main = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1rem;
  color: #222b45;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  text-align: center;
  color: #666;
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

const TrialSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 3rem 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
`;

const SectionTitle = styled.h2`
  font-size: 2.2rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  color: #222b45;
`;

const TrialCard = styled.div`
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: #fff;
  border-radius: 20px;
  padding: 3rem 2rem;
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    animation: float 6s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }
`;

const TrialBadge = styled.div`
  background: #ff6b35;
  color: #fff;
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-block;
  margin-bottom: 1rem;
`;

const TrialTitle = styled.h3`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const TrialDescription = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const TrialFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
  text-align: left;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const TrialFeature = styled.li`
  padding: 0.8rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 1rem;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:before {
    content: '✓';
    color: #4caf50;
    font-weight: bold;
    font-size: 1.2rem;
    background: #fff;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const TrialButton = styled.button`
  background: #fff;
  color: #007bff;
  border: none;
  border-radius: 12px;
  padding: 1.2rem 3rem;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }
`;

const FeaturesSection = styled.div`
  margin-bottom: 3rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const FeatureCard = styled.div`
  background: #f9f9f9;
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  border-left: 4px solid #007bff;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const FeatureTitle = styled.h4`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #222b45;
`;

const FeatureDescription = styled.p`
  color: #666;
  line-height: 1.6;
`;

const InfoSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
`;

const InfoTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #222b45;
`;

const InfoList = styled.ul`
  list-style: none;
  padding: 0;
`;

const InfoItem = styled.li`
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 1rem;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:before {
    content: 'ℹ️';
    font-size: 1.2rem;
  }
`;

const FreeTrials = () => {
  const trialFeatures = [
    "Full app rebranding with your logo",
    "Custom background and theme",
    "2 XC/XUI portal addresses",
    "Basic DNS controller access",
    "Standard support assistance",
    "7-day trial period",
    "No credit card required"
  ];

  const features = [
    {
      icon: "🚀",
      title: "Quick Setup",
      description: "Get started in minutes with our streamlined onboarding process."
    },
    {
      icon: "🎯",
      title: "Risk-Free",
      description: "Try our service without any commitment or payment required."
    },
    {
      icon: "📱",
      title: "Full Features",
      description: "Access all core features during your trial period."
    },
    {
      icon: "💬",
      title: "Support Included",
      description: "Get help and guidance throughout your trial experience."
    }
  ];

  const trialInfo = [
    "Trial period lasts for 7 days from activation",
    "No credit card or payment information required",
    "Full access to Standard plan features",
    "Easy upgrade to paid plans after trial",
    "Cancel anytime during the trial period",
    "Support team available for trial users"
  ];

  return (
    <>
      <Navbar />
      <Container>
        <Main>
          <Title>Free Trial</Title>
          <Subtitle>
            Experience our app rebranding service with a completely free 7-day trial. No credit card required, no commitment, just pure value.
          </Subtitle>

          <TrialSection>
            <SectionTitle>Start Your Free Trial</SectionTitle>
            <TrialCard>
              <TrialBadge>LIMITED TIME OFFER</TrialBadge>
              <TrialTitle>7-Day Free Trial</TrialTitle>
              <TrialDescription>
                Experience the full power of our app rebranding service with zero risk
              </TrialDescription>
              <TrialFeatures>
                {trialFeatures.map((feature, index) => (
                  <TrialFeature key={index}>{feature}</TrialFeature>
                ))}
              </TrialFeatures>
              <TrialButton onClick={() => window.location.href = '/signup'}>
                Start Free Trial Now
              </TrialButton>
            </TrialCard>
          </TrialSection>

          <FeaturesSection>
            <SectionTitle>Why Try Our Free Trial?</SectionTitle>
            <FeaturesGrid>
              {features.map((feature, index) => (
                <FeatureCard key={index}>
                  <FeatureIcon>{feature.icon}</FeatureIcon>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                </FeatureCard>
              ))}
            </FeaturesGrid>
          </FeaturesSection>

          <InfoSection>
            <InfoTitle>Trial Terms & Information</InfoTitle>
            <InfoList>
              {trialInfo.map((info, index) => (
                <InfoItem key={index}>{info}</InfoItem>
              ))}
            </InfoList>
          </InfoSection>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              Ready to transform your app? Start your free trial today!
            </p>
            <TrialButton 
              onClick={() => window.location.href = '/signup'}
              style={{ background: '#007bff', color: '#fff' }}
            >
              Get Started - It's Free!
            </TrialButton>
          </div>
        </Main>
      </Container>
      <Footer />
    </>
  );
};

export default FreeTrials;
