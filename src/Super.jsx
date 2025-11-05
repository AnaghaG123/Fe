import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

const Super = () => {
  return (
    <div><Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">My First Project</Navbar.Brand>
          <Nav className="me-auto">
            <Link style={{textDecoration:'none',color:'White'}} to="/">Home</Link>
            <Link style={{textDecoration:'none',color:'White'}} to="/Contact">Contact</Link>
            <Link style={{textDecoration:'none',color:'White'}} to="/About">About</Link>
            <Link style={{textDecoration:'none',color:'White'}} to="/Blog">Blog</Link>
            <Link style={{textDecoration:'none',color:'White'}} to="/Testimonials">Testimonials</Link>
          </Nav>
        </Container>
      </Navbar></div>
  )
}

export default Super