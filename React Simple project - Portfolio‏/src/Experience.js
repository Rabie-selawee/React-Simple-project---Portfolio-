import { Container, Card } from "react-bootstrap";

export default function Experience() {
  return (
    <Container className="my-5">
      <h1 className="text-center mb-4"> My Experience</h1>

      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Card.Title>Full Stack Developer</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">2025 | shai company – Present</Card.Subtitle>
          <Card.Text>
            • Developed full-stack web applications using React, HTML, CSS, and JavaScript.<br />
            • Built responsive Front-End interfaces with Bootstrap and CSS.<br />
            • Integrated databases with Oracle SQL and MySQL.<br />
            • Implemented security and authentication with .NET Core and identity frameworks.<br />
            • Collaborated in a team environment following Agile methodology.<br />
            • Tested applications using regression and integration testing.
            • Developed interactive web pages using React, HTML, CSS, and JS.<br />
            • Optimized website performance and SEO.<br />
            • Collaborated in Agile teams and used Git for version control.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}
