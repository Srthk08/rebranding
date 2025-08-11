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
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const PlanToggle = styled.div`
  display: flex;
  justify-content: center;
  background: #f0f0f0;
  border-radius: 12px;
  padding: 0.5rem;
  margin-bottom: 3rem;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
`;

const ToggleOption = styled.button`
  background: ${({ active }) => active ? '#007bff' : 'transparent'};
  color: ${({ active }) => active ? '#fff' : '#222b45'};
  border: none;
  border-radius: 8px;
  padding: 0.8rem 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
  font-size: 1.1rem;
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const PlanCard = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 2.5rem 2rem;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  border: 2px solid ${({ featured }) => featured ? '#007bff' : 'transparent'};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0,0,0,0.12);
  }
`;

const PlanName = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #222b45;
`;

const PlanPrice = styled.div`
  font-size: 3.5rem;
  font-weight: 700;
  color: #007bff;
  margin-bottom: 0.5rem;
`;

const PlanPeriod = styled.div`
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

const PlanFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
  text-align: left;
`;

const FeatureItem = styled.li`
  padding: 0.8rem 0;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:before {
    content: '✓';
    color: #4caf50;
    font-weight: bold;
    font-size: 1.2rem;
  }
`;

const PlanButton = styled.button`
  background: ${({ featured, theme }) => featured ? theme.colors.primary : '#fff'};
  color: ${({ featured, theme }) => featured ? '#fff' : theme.colors.primary};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: 12px;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
  width: 100%;
  
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }
`;

const FAQSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 3rem 2rem;
  margin-top: 3rem;
`;

const FAQTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 2rem;
  color: #222b45;
`;

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('lifetime');

  const plans = [
    {
      id: 'standard',
      name: 'Standard',
      price: billingCycle === 'lifetime' ? 99 : 9.99,
      features: [
        'Name & Logo Rebranding',
        'Background/Theme Customization',
        '2 DNS/Portal Addresses',
        'Free DNS Controller',
        'Basic Support',
        'App Updates (6 months)'
      ],
      featured: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: billingCycle === 'lifetime' ? 299 : 29.99,
      features: [
        'Everything in Standard',
        'Intro Video Integration',
        'Unlimited DNS/Portals',
        'Advanced Customization',
        'Priority Support',
        'App Updates (12 months)',
        'Future Updates at 19 GBP'
      ],
      featured: true
    },
    {
      id: 'pro-gold',
      name: 'Pro Gold',
      price: billingCycle === 'lifetime' ? 449 : 44.99,
      features: [
        'Everything in Pro',
        'Lifetime Free Updates',
        'Premium Support',
        'Custom Branding',
        'API Access',
        'White-label Options',
        'Priority Processing'
      ],
      featured: false
    }
  ];

  const faqs = [
    {
      question: "What's the difference between Lifetime and Monthly plans?",
      answer: "Lifetime plans give you unlimited access to your rebranded app forever, while Monthly plans require ongoing payments to maintain access."
    },
    {
      question: "Can I upgrade my plan later?",
      answer: "Yes, you can upgrade from Standard to Pro or Pro Gold at any time. Contact our support team for upgrade options."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee for all plans. If you're not satisfied, we'll refund your purchase."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and cryptocurrency payments including Bitcoin and Ethereum."
    }
  ];

  return (
    <>
      <Navbar />
      <Container>
        <Main>
          <Title>Choose Your Plan</Title>
          <Subtitle>
            Select the perfect plan for your app rebranding needs. All plans include our core features with different levels of customization and support.
          </Subtitle>

          <PlanToggle>
            <ToggleOption
              active={billingCycle === 'lifetime'}
              onClick={() => setBillingCycle('lifetime')}
            >
              Lifetime
            </ToggleOption>
            <ToggleOption
              active={billingCycle === 'monthly'}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </ToggleOption>
          </PlanToggle>

          <PlansGrid>
            {plans.map((plan) => (
              <PlanCard key={plan.id} featured={plan.featured}>
                {plan.featured && (
                  <div style={{ 
                    background: '#007bff', 
                    color: '#fff', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '20px', 
                    fontSize: '0.9rem', 
                    fontWeight: '600',
                    marginBottom: '1rem',
                    display: 'inline-block'
                  }}>
                    Most Popular
                  </div>
                )}
                <PlanName>{plan.name}</PlanName>
                <PlanPrice>${plan.price}</PlanPrice>
                <PlanPeriod>
                  {billingCycle === 'lifetime' ? 'One-time payment' : 'per month'}
                </PlanPeriod>
                <PlanFeatures>
                  {plan.features.map((feature, index) => (
                    <FeatureItem key={index}>{feature}</FeatureItem>
                  ))}
                </PlanFeatures>
                <PlanButton featured={plan.featured}>
                  Get Started
                </PlanButton>
              </PlanCard>
            ))}
          </PlansGrid>

          <FAQSection>
            <FAQTitle>Frequently Asked Questions</FAQTitle>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {faqs.map((faq, index) => (
                <div key={index} style={{ 
                  background: '#f9f9f9', 
                  padding: '1.5rem', 
                  borderRadius: '12px' 
                }}>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.5rem', color: '#222b45' }}>
                    {faq.question}
                  </h4>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </FAQSection>
        </Main>
      </Container>
      <Footer />
    </>
  );
};

export default Pricing;
