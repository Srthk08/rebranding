import React from 'react';
import styled from 'styled-components';

const Bar = styled.footer`
  width: 100vw;
  background: #101522;
  color: #fff;
  font-size: 1.05rem;
  text-align: center;
  padding: 1.1rem 0 0.7rem 0;
  border-radius: 18px 18px 0 0;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 20;
  box-shadow: 0 -2px 16px rgba(0,0,0,0.08);
`;
const Links = styled.div`
  margin-top: 0.5rem;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.2rem;
  a {
    color: #4fc3f7;
    text-decoration: none;
    font-weight: 500;
    font-size: 1.08rem;
    transition: color 0.18s;
    &:hover {
      color: #fff;
      text-decoration: underline;
    }
  }
`;

const Footer = () => (
  <Bar>
    &copy; 2024 All Rights Reserved by Rebranded Neutro Player APK
    <Links>
      <a href="#">Cookies Policy</a>
      <a href="#">Term and Conditions</a>
      <a href="#">Refund Policy</a>
      <a href="#">Privacy Policy</a>
    </Links>
  </Bar>
);

export default Footer;
