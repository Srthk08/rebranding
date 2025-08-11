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
  max-width: 1000px;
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
`;

const CategoryTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const CategoryTab = styled.button`
  background: ${({ active }) => active ? '#007bff' : '#fff'};
  color: ${({ active }) => active ? '#fff' : '#222b45'};
  border: 2px solid #007bff;
  border-radius: 25px;
  padding: 0.8rem 1.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
  
  &:hover {
    background: #007bff;
    color: #fff;
  }
`;

const FAQSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #222b45;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 1rem;
`;

const FAQItem = styled.div`
  border-bottom: 1px solid #f0f0f0;
  padding: 1.5rem 0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const Question = styled.div`
  font-weight: 600;
  font-size: 1.1rem;
  color: #222b45;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ isOpen }) => isOpen ? '1rem' : '0'};
`;

const Answer = styled.div`
  color: #666;
  line-height: 1.6;
  display: ${({ isOpen }) => isOpen ? 'block' : 'none'};
`;

const FAQs = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqData = {
    general: [
      {
        question: "What is app rebranding?",
        answer: "App rebranding is the process of customizing an existing application with your own brand elements, including logos, colors, themes, and sometimes additional features while maintaining the core functionality."
      },
      {
        question: "How long does the rebranding process take?",
        answer: "The complete rebranding process typically takes 24-48 hours from the time you submit your request. This includes logo customization, portal configuration, and app generation."
      },
      {
        question: "What types of apps can be rebranded?",
        answer: "We specialize in rebranding streaming and media applications, particularly those using XC/XUI technology. This includes IPTV apps, streaming platforms, and media players."
      }
    ],
    technical: [
      {
        question: "What are XC/XUI portals?",
        answer: "XC/XUI portals are server addresses that your rebranded app will connect to for content delivery. These are typically streaming servers that provide access to media content."
      },
      {
        question: "How many portals can I add?",
        answer: "The number of portals depends on your plan. Standard plans allow 2 portals, while Pro and Pro Gold plans support unlimited portal addresses."
      },
      {
        question: "What file formats are supported for logos?",
        answer: "We support JPG, PNG, and SVG formats. For best results, we recommend using PNG or SVG files with dimensions of 512x512 pixels or higher."
      }
    ],
    pricing: [
      {
        question: "What's the difference between Lifetime and Monthly plans?",
        answer: "Lifetime plans are one-time payments that give you permanent access to your rebranded app. Monthly plans require ongoing payments to maintain access and updates."
      },
      {
        question: "Can I upgrade my plan later?",
        answer: "Yes, you can upgrade from Standard to Pro or Pro Gold at any time. Contact our support team for upgrade options and pricing adjustments."
      },
      {
        question: "Do you offer refunds?",
        answer: "We offer a 30-day money-back guarantee for all plans. If you're not satisfied with our service, we'll provide a full refund."
      }
    ],
    support: [
      {
        question: "What support options are available?",
        answer: "We provide email support, live chat, and Telegram support. Pro and Pro Gold plans include priority support with faster response times."
      },
      {
        question: "How do I get help if something goes wrong?",
        answer: "You can contact our support team through multiple channels: email, live chat, or our Telegram support channel. We typically respond within 24 hours."
      },
      {
        question: "Do you provide tutorials or documentation?",
        answer: "Yes, we provide comprehensive documentation, video tutorials, and step-by-step guides to help you through the rebranding process."
      }
    ]
  };

  const categories = [
    { id: 'general', name: 'General Questions' },
    { id: 'technical', name: 'Technical Support' },
    { id: 'pricing', name: 'Pricing & Plans' },
    { id: 'support', name: 'Support & Help' }
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <>
      <Navbar />
      <Container>
        <Main>
          <Title>Frequently Asked Questions</Title>
          <Subtitle>
            Find answers to common questions about our app rebranding service. Can't find what you're looking for? Contact our support team.
          </Subtitle>

          <CategoryTabs>
            {categories.map((category) => (
              <CategoryTab
                key={category.id}
                active={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </CategoryTab>
            ))}
          </CategoryTabs>

          <FAQSection>
            <SectionTitle>{categories.find(c => c.id === activeCategory)?.name}</SectionTitle>
            {faqData[activeCategory].map((faq, index) => (
              <FAQItem key={index}>
                <Question 
                  isOpen={openFAQ === `${activeCategory}-${index}`}
                  onClick={() => toggleFAQ(`${activeCategory}-${index}`)}
                >
                  {faq.question}
                  <span style={{ fontSize: '1.2rem' }}>
                    {openFAQ === `${activeCategory}-${index}` ? '−' : '+'}
                  </span>
                </Question>
                <Answer isOpen={openFAQ === `${activeCategory}-${index}`}>
                  {faq.answer}
                </Answer>
              </FAQItem>
            ))}
          </FAQSection>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              Still have questions? We're here to help!
            </p>
            <button 
              onClick={() => window.open('mailto:support@rebranded.com')}
              style={{
                background: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background 0.18s'
              }}
            >
              Contact Support
            </button>
          </div>
        </Main>
      </Container>
      <Footer />
    </>
  );
};

export default FAQs;
