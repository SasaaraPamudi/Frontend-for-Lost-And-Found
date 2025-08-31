import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { useUser } from "../../context/UserContext";


export default function UserNavbar() {
    const { user } = useUser();

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                {/* Brand / Logo */}
                <Navbar.Brand href="/">Lost & Found</Navbar.Brand>

                {/* Hamburger menu for small screens */}
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    <Nav>
                        {user ? (
                            <Navbar.Text>
                                Signed in as:{" "}
                                <a href="#profile">{user.name}</a>
                            </Navbar.Text>
                        ) : (
                            <Navbar.Text>
                                <a href="/login">Login</a>
                            </Navbar.Text>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
