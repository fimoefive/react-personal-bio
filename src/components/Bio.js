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

const skills = ['Texan', 'Audio Engineering', 'Music Business'];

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
        <Col md="8" lg="6">
          <Card className="bio-card shadow-sm">
            <CardBody className="text-center">
              <p className="bio-eyebrow">ABOUT ME</p>

              <div className="bio-avatar">
                <img src={avatar} alt="Martin Sisk" />
              </div>

              <h2 className="bio-name">Martin Sisk</h2>
              <p className="bio-tagline">Audio Engineer turned Developer</p>

              <hr className="bio-divider" />

              <p className="bio-text">I am a native Texan from the smallest county geographically in Texas.</p>

              <p className="bio-text">Studied audio engineering, music business, and later transitioned into software development. I enjoy combining my technical skills with my creative background to build innovative solutions. With a focus on problem-solving and user experience, I strive to make technology more accessible and effective. I am passionate about creating meaningful experiences through technology. I have a strong commitment to continuous learning and growth for my technical pursuits and career goals.</p>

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
