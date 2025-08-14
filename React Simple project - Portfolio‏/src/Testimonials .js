import React from "react";
import { Container, Card, Row, Col } from "react-bootstrap";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Dr Rame",
      role: "Professor at Yarmouk University",
      comment:
        "Rabie is a dedicated developer with excellent problem-solving skills",
    },
    {
      id: 2,
      name: "roaa abushaqrah",
      role: "Team Lead at Shai Company",
      comment:
        "Rabie consistently delivered high-quality full-stack solutions on time",
    },
    {
      id: 3,
      name: "Ali Ahmad",
      role: "Client",
      comment: "Very professional and attentive to project requirements",
    },
  ];

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">My Testimonials</h1>
      <Row className="g-4">
        {testimonials.map((t) => (
          <Col md={4} key={t.id}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Text>"{t.comment}"</Card.Text>
                <Card.Subtitle className="mt-3 text-muted">
                  {t.name}
                </Card.Subtitle>
                <Card.Text className="text-muted">{t.role}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
