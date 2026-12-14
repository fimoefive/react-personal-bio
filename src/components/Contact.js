import React from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody
} from 'reactstrap';
import './comStyles/contact.scss';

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

export default function Contact() {
  return (
    <Container className="contact-container">
      <Row className="justify-content-center">
        <Col md="8" lg="6">
          <Card className="contact-card shadow-sm">
            <CardBody className="text-center">
              <p className="contact-eyebrow">GET IN TOUCH</p>
              <h2 className="contact-heading">Contact Me</h2>
              <hr className="contact-divider" />
              <div className="contact-social">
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
