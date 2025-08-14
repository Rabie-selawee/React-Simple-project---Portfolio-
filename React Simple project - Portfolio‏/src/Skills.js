import { Container, Row, Col, ProgressBar } from "react-bootstrap";

export default function Skills() {
  const skills = [
    { id: 1, name: "HTML5, CSS3, JS", level: 98 },
    { id: 2, name: "React & TypeScript", level: 95 },
    { id: 3, name: ".NET / .NET Core Frameworks", level: 85 },
    { id: 4, name: "Good knowledge in .NET Web Forms", level: 85 },
    { id: 4, name: "Entity Frameworks", level: 70 },
    { id: 5, name: "Web Security & Identity Frameworks", level: 75 },
    { id: 6, name: "SQL (MySQL, Oracle SQL)", level: 95 },
    { id: 7, name: "Regression & Integration Testing", level: 80 },
    { id: 8, name: "Python", level: 85 },
    { id: 9, name: "PHP", level: 90 },
    { id: 10, name: "Data Analysis", level: 95 },
    { id: 11, name: "SEO", level: 95 },
    { id: 12, name: "Source Control (Git)", level: 92 },
    {id: 13, name: "Data Science & Analytics (ML, Data Mining, Power BI)", level: 95,},
    { id: 14, name: "Networking & Security Fundamentals", level: 75 },
  ];

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">My Skills</h1>
      <Row className="g-4">
        {skills.map((skill) => (
          <Col md={6} key={skill.id}>
            <h5>{skill.name}</h5>
            <ProgressBar
              now={skill.level}
              label={`${skill.level}%`}
              
              animated
            />
          </Col>
        ))}
      </Row>
      <br></br>
    </Container>
  );
}
