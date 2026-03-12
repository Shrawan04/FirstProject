import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button, Navbar } from 'react-bootstrap';

function Classgroups() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sharedItems, setSharedItems] = useState([]);
  const [selectedTab, setSelectedTab] = useState('Messages');

  const API_BASE_URL = 'http://localhost/Project_Final/backend/chat.php';

  // Fetch messages from the backend
  const fetchMessages = async () => {
    try {
      console.log('Fetching messages from:', `${API_BASE_URL}?endpoint=messages`);
      const response = await fetch(`${API_BASE_URL}?endpoint=messages`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  // Fetch shared PDFs from the backend
  const fetchSharedItems = async () => {
    try {
      console.log('Fetching shared items from:', `${API_BASE_URL}?endpoint=shared_pdfs`);
      const response = await fetch(`${API_BASE_URL}?endpoint=shared_pdfs`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setSharedItems(data);
    } catch (error) {
      console.error('Error fetching shared items:', error);
    }
  };

  // Post a new message to the backend
  const handleSendMessage = async () => {
    if (newMessage.trim() !== '') {
      try {
        const response = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sender: 'You', text: newMessage }),
        });
        const result = await response.json();
        if (result.success) {
          setNewMessage('');
          fetchMessages();
        } else {
          console.error('Error sending message:', result.error);
        }
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    if (selectedTab === 'Messages') {
      fetchMessages();
    } else if (selectedTab === 'Shared Items') {
      fetchSharedItems();
    }
  }, [selectedTab]);

  return (
    <div style={{ backgroundColor: '#f4f4f4', height: '100vh', overflowX: 'hidden', boxSizing: 'border-box' }}>
      <Container fluid className="p-0" style={{ height: '100vh' }}>
        <Row className="h-100">
          {/* Sidebar */}
          <Col md={3} className="border-end" style={{ backgroundColor: '#333333' }}>
            <div className="p-3" style={{ height: '100vh' }}>
              <div
                className="chatTitle"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#333333',
                  padding: '10px 20px',
                  borderRadius: '50px',
                  fontWeight: 'bold',
                }}
              >
                <h5 className="mb-0">Chats</h5>
              </div>
              <Navbar>
                <Container>
                  <Navbar.Brand
                    href="#home"
                    style={{ color: '#ffffff' }}
                    onClick={() => setSelectedTab('Messages')}
                  >
                    Messages
                  </Navbar.Brand>
                </Container>
              </Navbar>
              <Navbar>
                <Container>
                  <Navbar.Brand
                    href="#home"
                    style={{ color: '#ffffff' }}
                    onClick={() => setSelectedTab('Shared Items')}
                  >
                    Shared Items
                  </Navbar.Brand>
                </Container>
              </Navbar>
            </div>
          </Col>

          {/* Main Content */}
          <Col md={9}>
            <div className="p-3 border-bottom" style={{ backgroundColor: '#ffffff' }}>
              <h5 style={{ color: '#333333' }}>TY BSc-CS</h5>
            </div>

            {selectedTab === 'Messages' ? (
              <div className="p-3 flex-grow-1" style={{ overflowY: 'scroll', height: 'calc(100vh - 160px)', backgroundColor: '#ffffff' }}>
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`d-flex ${msg.sender === 'You' ? 'justify-content-end' : 'justify-content-start'} mb-2`}
                  >
                    <div
                      style={{
                        backgroundColor: msg.sender === 'You' ? '#27ae60' : '#76c893',
                        color: '#ffffff',
                        padding: '10px',
                        borderRadius: '20px',
                        maxWidth: '80%',
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 flex-grow-1" style={{ overflowY: 'scroll', height: 'calc(100vh - 160px)', backgroundColor: '#ffffff' }}>
                <h5 style={{ color: '#333333' }}>Shared Items (PDFs)</h5>
                {sharedItems.map((item, idx) => (
                  <div key={idx} style={{ marginBottom: '10px' }}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: '#27ae60',
                        textDecoration: 'none',
                      }}
                    >
                      {item.title}
                    </a>
                  </div>
                ))}
              </div>
            )}

            {selectedTab === 'Messages' && (
              <div className="p-2 border-top" style={{ backgroundColor: '#ffffff' }}>
                <InputGroup>
                  <Form.Control
                    as="textarea"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    style={{ borderRadius: '20px', resize: 'none', minHeight: '60px' }}
                  />
                  <Button
                    variant="success"
                    onClick={handleSendMessage}
                    style={{ backgroundColor: '#27ae60', borderColor: '#27ae60', color: '#ffffff', borderRadius: '20px' }}
                  >
                    Send
                  </Button>
                </InputGroup>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Classgroups;
