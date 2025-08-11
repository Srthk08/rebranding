import React from 'react';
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

const ProcessSection = styled.div`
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

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const StepCard = styled.div`
  text-align: center;
  padding: 2rem 1.5rem;
  background: #f9f9f9;
  border-radius: 16px;
  border-left: 4px solid #007bff;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StepNumber = styled.div`
  width: 60px;
  height: 60px;
  background: #007bff;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 auto 1.5rem;
`;

const StepTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #222b45;
`;

const StepDescription = styled.p`
  color: #666;
  line-height: 1.6;
`;

const FeaturesSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 3rem 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  text-align: center;
  padding: 2rem;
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

const CTAButton = styled.button`
  background: #007bff;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 1.2rem 3rem;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
  display: block;
  margin: 0 auto;
  
  &:hover {
    background: #0056b3;
  }
`;

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: "Upload Your Assets",
      description: "Start by uploading your app logo, background images, and any other branding materials you want to customize."
    },
    {
      number: 2,
      title: "Configure Portals",
      description: "Add your XC/XUI portal addresses. These are the servers your rebranded app will connect to for content delivery."
    },
    {
      number: 3,
      title: "Select Your Plan",
      description: "Choose from our Standard, Pro, or Pro Gold plans based on your needs and budget requirements."
    },
    {
      number: 4,
      title: "Submit Request",
      description: "Review your selections and submit your request. Our team will begin processing immediately."
    },
    {
      number: 5,
      title: "App Generation",
      description: "We'll generate your custom rebranded app with all your specifications and branding elements."
    },
    {
      number: 6,
      title: "Download & Deploy",
      description: "Receive your rebranded app within 24-48 hours. Download and deploy it on your preferred platforms."
    }
  ];

  const features = [
    {
      icon: "🎨",
      title: "Custom Branding",
      description: "Complete control over logos, colors, themes, and visual elements to match your brand identity."
    },
    {
      icon: "⚡",
      title: "Fast Processing",
      description: "Quick turnaround time with most apps generated within 24-48 hours of request submission."
    },
    {
      icon: "🔒",
      title: "Secure & Reliable",
      description: "Enterprise-grade security and reliability ensuring your app works consistently across all devices."
    },
    {
      icon: "📱",
      title: "Multi-Platform",
      description: "Support for Android, iOS, and other platforms with optimized performance for each."
    },
    {
      icon: "🔄",
      title: "Easy Updates",
      description: "Simple update process for future app versions and feature enhancements."
    },
    {
      icon: "💬",
      title: "24/7 Support",
      description: "Round-the-clock support through email, live chat, and Telegram channels."
    }
  ];

  return (
    <>
      <Navbar />
      <Container>
        <Main>
          <Title>How It Works</Title>
          <Subtitle>
            Our app rebranding process is simple, fast, and professional. Follow these steps to get your custom rebranded app in no time.
          </Subtitle>

          <ProcessSection>
            <SectionTitle>The Rebranding Process</SectionTitle>
            <StepsGrid>
              {steps.map((step) => (
                <StepCard key={step.number}>
                  <StepNumber>{step.number}</StepNumber>
                  <StepTitle>{step.title}</StepTitle>
                  <StepDescription>{step.description}</StepDescription>
                </StepCard>
              ))}
            </StepsGrid>
          </ProcessSection>

          <FeaturesSection>
            <SectionTitle>Why Choose Our Service?</SectionTitle>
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

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <CTAButton onClick={() => window.location.href = '/signup'}>
              Get Started Now
            </CTAButton>
          </div>
        </Main>
      </Container>
      <Footer />
    </>
  );
};

export default HowItWorks;
