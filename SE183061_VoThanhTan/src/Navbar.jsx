import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <>
      <div className="nvabar">
        <Container
          style={{ position: "relative", left: "70px", color: "white" }}
        >
          <Row className="py-4 ">
            <Col>
              <Link to="/se183061/all-materials" className="nav-link">
                Home
              </Link>
            </Col>
            <Col className="px-3">
              <Link to="/se183061/all-materials" className="nav-link">
                {" "}
                All materials{" "}
              </Link>{" "}
            </Col>
            <Col className="px-3">
              <Link to="/se183061/main-materials" className="nav-link">
                Main Materials
              </Link>
            </Col>
            <Col className="px-3">
              <Link to="/se183061/management" className="nav-link">
                Materials Management
              </Link>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
