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

const FAQItem = styled.div`
  border-bottom: 1px solid #e6e6e6;
  padding: 1.5rem 0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const FAQQuestion = styled.div`
  font-weight: 600;
  font-size: 1.1rem;
  color: #222b45;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ isOpen }) => isOpen ? '1rem' : '0'};
`;

const FAQAnswer = styled.div`
  color: #666;
  line-height: 1.6;
  display: ${({ isOpen }) => isOpen ? 'block' : 'none'};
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

const ContactCard = styled.div`
  background: #f9f9f9;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border-left: 4px solid #007bff;
`;

const Help = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How do I upload my app logo?",
      answer: "Go to the Dashboard > Upload File step. Click 'Browser File' to select your logo image. Supported formats: JPG, PNG, SVG. Recommended size: 512x512 pixels."
    },
    {
      id: 2,
      question: "What are XC/XUI portals?",
      answer: "XC/XUI portals are server addresses that your rebranded app will connect to. You can add up to 2 portal addresses in the 'Add XC/XUI Portals' step."
    },
    {
      id: 3,
      question: "How do I select a plan?",
      answer: "In the 'Select Plan' step, choose between Standard ($99), Pro ($299), or Pro Gold ($449). You can select Lifetime or Monthly billing cycles."
    },
    {
      id: 4,
      question: "How long does app generation take?",
      answer: "After submitting your request, your rebranded app will be generated within 24-48 hours. You'll receive an email notification when it's ready."
    },
    {
      id: 5,
      question: "Can I change my plan later?",
      answer: "Yes, you can upgrade your plan at any time. Contact our support team to discuss plan changes and pricing adjustments."
    }
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <>
      <TopNav />
      <Wrapper>
        <Sidebar />
        <Main>
          <Title>Help & Support</Title>
          
          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h3>
            {faqs.map((faq) => (
              <FAQItem key={faq.id}>
                <FAQQuestion 
                  isOpen={openFAQ === faq.id}
                  onClick={() => toggleFAQ(faq.id)}
                >
                  {faq.question}
                  <span style={{ fontSize: '1.2rem' }}>
                    {openFAQ === faq.id ? '−' : '+'}
                  </span>
                </FAQQuestion>
                <FAQAnswer isOpen={openFAQ === faq.id}>
                  {faq.answer}
                </FAQAnswer>
              </FAQItem>
            ))}
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Contact Support
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <ContactCard>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>📧 Email Support</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>
                  Get help via email within 24 hours
                </p>
                <Button onClick={() => window.open('mailto:support@rebranded.com')}>
                  Send Email
                </Button>
              </ContactCard>
              
              <ContactCard>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>💬 Live Chat</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>
                  Chat with our support team in real-time
                </p>
                <Button onClick={() => window.open('https://t.me/rebranded_support')}>
                  Start Chat
                </Button>
              </ContactCard>
              
              <ContactCard>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>📱 Telegram</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>
                  Join our Telegram support channel
                </p>
                <Button onClick={() => window.open('https://t.me/rebranded_support')}>
                  Join Channel
                </Button>
              </ContactCard>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Quick Start Guide
            </h3>
            <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '12px' }}>
              <ol style={{ paddingLeft: '1.5rem', lineHeight: '2' }}>
                <li><strong>Upload File:</strong> Add your app logo and preview images</li>
                <li><strong>Add Portals:</strong> Configure XC/XUI server addresses</li>
                <li><strong>Select Plan:</strong> Choose your pricing plan and billing cycle</li>
                <li><strong>Request App:</strong> Review and submit your request</li>
                <li><strong>Wait for Generation:</strong> Receive your rebranded app within 24-48 hours</li>
              </ol>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Video Tutorials
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: '#f0f0f0', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎥</div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Getting Started</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Complete walkthrough of the app rebranding process</p>
                <Button>Watch Video</Button>
              </div>
              
              <div style={{ background: '#f0f0f0', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎥</div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Portal Configuration</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>How to set up XC/XUI portals correctly</p>
                <Button>Watch Video</Button>
              </div>
              
              <div style={{ background: '#f0f0f0', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎥</div>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Plan Selection</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Understanding different plans and features</p>
                <Button>Watch Video</Button>
              </div>
            </div>
          </Card>
        </Main>
      </Wrapper>
      <Footer />
    </>
  );
};

export default Help;
