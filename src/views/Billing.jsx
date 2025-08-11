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

const BillingCard = styled.div`
  background: #f9f9f9;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border-left: 4px solid #007bff;
`;

const StatusBadge = styled.span`
  background: ${({ status }) => 
    status === 'paid' ? '#4caf50' : 
    status === 'pending' ? '#ff9800' : '#f44336'};
  color: #fff;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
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

const mockBillingData = [
  {
    id: 1,
    date: '2024-01-15',
    description: 'Pro Plan - Lifetime',
    amount: 299,
    status: 'paid',
    invoice: 'INV-001'
  },
  {
    id: 2,
    date: '2024-01-10',
    description: 'Standard Plan - Monthly',
    amount: 99,
    status: 'pending',
    invoice: 'INV-002'
  },
  {
    id: 3,
    date: '2024-01-05',
    description: 'Pro Gold Plan - Lifetime',
    amount: 449,
    status: 'paid',
    invoice: 'INV-003'
  }
];

const Billing = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  return (
    <>
      <TopNav />
      <Wrapper>
        <Sidebar />
        <Main>
          <Title>My Billing</Title>
          
          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Billing Overview
            </h3>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#007bff' }}>
                  ${mockBillingData.reduce((sum, item) => sum + item.amount, 0)}
                </div>
                <div style={{ color: '#888' }}>Total Spent</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#4caf50' }}>
                  {mockBillingData.filter(item => item.status === 'paid').length}
                </div>
                <div style={{ color: '#888' }}>Paid Invoices</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: '#ff9800' }}>
                  {mockBillingData.filter(item => item.status === 'pending').length}
                </div>
                <div style={{ color: '#888' }}>Pending</div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Billing History
            </h3>
            <div style={{ marginBottom: '1rem' }}>
              <select 
                value={selectedPeriod} 
                onChange={(e) => setSelectedPeriod(e.target.value)}
                style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #e6e6e6' }}
              >
                <option value="all">All Time</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
            
            {mockBillingData.map((item) => (
              <BillingCard key={item.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: '0.3rem' }}>
                      {item.description}
                    </div>
                    <div style={{ color: '#888', fontSize: '0.9rem' }}>
                      {item.date} • {item.invoice}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                      ${item.amount}
                    </div>
                    <StatusBadge status={item.status}>
                      {item.status.toUpperCase()}
                    </StatusBadge>
                    <Button>Download</Button>
                  </div>
                </div>
              </BillingCard>
            ))}
          </Card>

          <Card>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>
              Payment Methods
            </h3>
            <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>💳</div>
                <div>
                  <div style={{ fontWeight: 600 }}>Visa ending in 4242</div>
                  <div style={{ color: '#888', fontSize: '0.9rem' }}>Expires 12/25</div>
                </div>
                <Button style={{ marginLeft: 'auto' }}>Edit</Button>
              </div>
              <Button>Add New Payment Method</Button>
            </div>
          </Card>
        </Main>
      </Wrapper>
      <Footer />
    </>
  );
};

export default Billing;
