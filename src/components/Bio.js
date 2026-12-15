import React from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Badge
} from 'reactstrap';
import avatar from '../assets/profile.jpg';
import './comStyles/bio.scss';

const skills = ['Texan', 'Audio Engineer', 'Application Developer', 'Musician', 'IT Professional'];

const socialLinks = [
  {
    href: 'https://github.com/fimoefive',
    label: 'GitHub',
    icon: 'fab fa-github'
  },
  {
    href: 'https://www.linkedin.com/in/martin-j-sisk/',
    label: 'LinkedIn',
    icon: 'fab fa-linkedin-in'
  },
  {
    href: 'mailto:martin.j.sisk@gmail.com',
    label: 'Email',
    icon: 'fas fa-envelope'
  }
];

export default function Bio() {
  return (
    <Container className="bio-container">
      <Row className="justify-content-center">
        <Col md="12" lg="8" xl="7">
          <Card className="bio-card shadow-sm">
            <CardBody className="text-center">
              <p className="bio-eyebrow">ABOUT ME</p>

              <div className="bio-avatar">
                <img src={avatar} alt="Martin Sisk" />
              </div>
              <section className="bio-section">
                <header className="bio-header">
                  <h2 className="bio-name">Martin Sisk</h2>
                  <p className="bio-tagline">Audio Engineer to Developer</p>
                </header>

                <hr className="bio-divider" />

                <div className="bio-text">
                  <p>
                    I am a native Texan from the smallest county geographically in Texas.
                  </p>
                  <p>
                    I studied audio engineering and music business before transitioning into
                    software development, where I combine my technical skills with my creative
                    background to build innovative solutions.
                  </p>
                  <p>
                    With a focus on problem-solving and user experience, I strive to make
                    technology more accessible and effective—creating meaningful experiences
                    driven by a commitment to continuous learning and growth.
                  </p>
                </div>
              </section>

              <div className="bio-badges">
                {skills.map((skill) => (
                  <Badge key={skill} color="info" pill className="bio-badge">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="bio-social">
                {socialLinks.map(({ href, label, icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <i className={icon} />
                  </a>
                ))}
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
