import { Container, Card } from "react-bootstrap";

export default function Education() {
  return (
    <Container className="my-5">
      <h1 className="text-center mb-4"> My Education</h1>

      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Card.Title>Bachelor of Computer Information Systems</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">Yarmouk University | 2019 – 2025</Card.Subtitle>
          <Card.Text>
            • Dean’s Honor List – Yarmouk University (Spring 2019, Spring 2025)<br />
            • GPA: 80.4 (Very Good)
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}
