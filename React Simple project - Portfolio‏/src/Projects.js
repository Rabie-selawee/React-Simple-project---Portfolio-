import { Container, Card, ListGroup } from "react-bootstrap";

export default function Projects() {
  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">My Projects</h1>

      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Card.Title> yarmouk University Final Project – Attendance Tracking</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">13 - 01 - 2025</Card.Subtitle>
          <Card.Text>
            Attendance Tracking System is a digital solution designed to streamline and automate attendance registration in universities using QR codes. The system is built using .NET Core, React.js, and Flutter, ensuring a seamless experience for faculty members and students.
          </Card.Text>

          <h5>Key Features:</h5>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <strong>Web Application for Faculty Members:</strong> Professors can generate QR codes for their lectures, allowing them to track student attendance effortlessly.
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Mobile Application for Students:</strong> Students use the app to scan the QR code upon entering the lecture, instantly marking their attendance.
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Real-Time Attendance Tracking:</strong> The system updates attendance records instantly in a centralized database.
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Data Security & Reliability:</strong> Ensures accurate and tamper-proof attendance records, preventing fraud or unauthorized access.
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Filtering & Reporting:</strong> Teachers can monitor attendance, track absences, and generate detailed attendance reports.
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>User-Friendly Interface:</strong> The platform is designed for easy navigation, making attendance management efficient and hassle-free.
            </ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>

    </Container>
  );
}
