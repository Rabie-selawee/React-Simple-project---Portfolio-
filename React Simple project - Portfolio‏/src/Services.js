import { Container, Row, Col, Card } from "react-bootstrap";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Web Design",
      description: "Creating visually appealing and user-friendly websites.",
      icon: "🌐",
    },
    {
      id: 2,

      title: "Front-End Development",
      description:
        "Building interactive interfaces with React, HTML, CSS, and JS.",
      icon: "💻",
    },
    {
      id:3 ,

      title: "Back-End Development",
      description: "Developing server-side applications and APIs.",
      icon: "🛠️",
    },
    {
      id: 4,

      title: "SEO Optimization",
      description: "Improving website visibility and search engine ranking.",
      icon: "🔍",
    },
    {
      id: 5,

      title: "Responsive Design",
      description: "Ensuring websites look great on all devices.",
      icon: "📱",
    },
  ];

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">My Services</h1>
      <Row className="g-4">
        {services.map((service) => (
          <Col md={4} key={service.id}>
            <Card className="h-100 text-center shadow-sm">
              <Card.Body>
                <Card.Title style={{ fontSize: "2rem" }}>
                  {service.icon}
                </Card.Title>
                <Card.Subtitle className="mb-2 mt-2">
                  {service.title}
                </Card.Subtitle>
                <Card.Text>{service.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
