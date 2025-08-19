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
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactForm = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
`;

const FormTitle = styled.h3`
  font-size: 1.8rem;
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
  transition: border-color 0.18s;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.18s;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const Button = styled.button`
  background: #007bff;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
  width: 100%;
  
  &:hover {
    background: #0056b3;
  }
`;

const ContactInfo = styled.div`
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

const ContactMethod = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const Icon = styled.div`
  font-size: 2rem;
  width: 60px;
  height: 60px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ContactDetails = styled.div`
  flex: 1;
`;

const MethodTitle = styled.h4`
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: #222b45;
`;

const MethodInfo = styled.p`
  color: #666;
  margin-bottom: 0.3rem;
`;

const MethodLink = styled.a`
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

const SupportSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
  text-align: center;
`;

const SupportTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #222b45;
`;

const SupportSubtitle = styled.p`
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.1rem;
`;

const SupportButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const SupportButton = styled.button`
  background: ${({ primary }) => primary ? '#007bff' : '#fff'};
  color: ${({ primary }) => primary ? '#fff' : '#007bff'};
  border: 2px solid #007bff;
  border-radius: 8px;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
  
  &:hover {
    background: #007bff;
    color: #fff;
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Navbar />
      <Container>
        <Main>
          <Title>Contact Us</Title>
          <Subtitle>
            Have questions or need support? We're here to help. Reach out to us through any of the channels below.
          </Subtitle>

          <ContactGrid>
            <ContactForm>
              <FormTitle>Send us a Message</FormTitle>
              <form onSubmit={handleSubmit}>
                <Input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                <TextArea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                <Button type="submit">Send Message</Button>
              </form>
            </ContactForm>

            <ContactInfo>
              <InfoTitle>Get in Touch</InfoTitle>
              
              <ContactMethod>
                <Icon>📧</Icon>
                <ContactDetails>
                  <MethodTitle>Email Support</MethodTitle>
                  <MethodInfo>Get help via email</MethodInfo>
                  <MethodLink href="mailto:support@rebranded.com">
                    support@rebranded.com
                  </MethodLink>
                </ContactDetails>
              </ContactMethod>

              <ContactMethod>
                <Icon>💬</Icon>
                <ContactDetails>
                  <MethodTitle>Live Chat</MethodTitle>
                  <MethodInfo>Chat with our team</MethodInfo>
                  <MethodLink href="https://t.me/rebranded_support" target="_blank" rel="noopener noreferrer">
                    Start Chat
                  </MethodLink>
                </ContactDetails>
              </ContactMethod>

              <ContactMethod>
                <Icon>📱</Icon>
                <ContactDetails>
                  <MethodTitle>Telegram</MethodTitle>
                  <MethodInfo>Join our channel</MethodInfo>
                  <MethodLink href="https://t.me/rebranded_support" target="_blank" rel="noopener noreferrer">
                    @rebranded_support
                  </MethodLink>
                </ContactDetails>
              </ContactMethod>

              <ContactMethod>
                <Icon>🌐</Icon>
                <ContactDetails>
                  <MethodTitle>Website</MethodTitle>
                  <MethodInfo>Visit our main site</MethodInfo>
                  <MethodLink href="https://rebranded.com" target="_blank" rel="noopener noreferrer">
                    rebranded.com
                  </MethodLink>
                </ContactDetails>
              </ContactMethod>
            </ContactInfo>
          </ContactGrid>

          <SupportSection>
            <SupportTitle>Need Immediate Help?</SupportTitle>
            <SupportSubtitle>
              Our support team is available 24/7 to assist you with any questions or issues.
            </SupportSubtitle>
            <SupportButtons>
              <SupportButton primary onClick={() => window.open('https://t.me/rebranded_support', '_blank', 'noopener,noreferrer')}>
                💬 Start Live Chat
              </SupportButton>
              <SupportButton onClick={() => window.open('mailto:support@rebranded.com', '_blank', 'noopener,noreferrer')}>
                📧 Send Email
              </SupportButton>
              <SupportButton onClick={() => window.open('https://t.me/rebranded_support', '_blank', 'noopener,noreferrer')}>
                📱 Join Telegram
              </SupportButton>
            </SupportButtons>
          </SupportSection>
        </Main>
      </Container>
      <Footer />
    </>
  );
};

export default Contact;
