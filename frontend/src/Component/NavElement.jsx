import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavElement() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Write</Nav.Link>
            <Nav.Link href="#link">Calender</Nav.Link>
            <Nav.Link href="#link">Diary</Nav.Link>
            <Nav.Link href="#action/3.1">Achieve</Nav.Link>
            <Nav.Link href="#action/3.2">Trash </Nav.Link>
            <Nav.Link href="#action/3.2">Folder </Nav.Link>
          </Nav>
        </Navbar.Collapse>
        
      </Container>
    </Navbar> 
  );
}

export default NavElement;