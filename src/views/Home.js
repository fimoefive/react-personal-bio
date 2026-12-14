import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Button
} from 'reactstrap';
import avatar from '../assets/profile-home.jpg';
import './viewStyles/home.scss';

export default function Home() {
  return (
    <section className="home-hero">
      <Container>
        <Row className="justify-content-center">
          <Col md="8" lg="6">
            <div className="home-avatar">
              <img src={avatar} alt="Martin Sisk" />
            </div>

            <p className="home-eyebrow">WELCOME TO MY PORTFOLIO</p>
            <h1 className="home-title">Martin Sisk</h1>
            <p className="home-subtitle">Developer. Musician. Problem Solver.</p>
            <p className="home-lead">
              I help turn complex ideas into intuitive software experiences. Combining a
              foundation in audio engineering and music business with years of full-stack
              development experience, I build applications that balance technical excellence
              with a deep focus on the people using them.
            </p>

            <div className="home-cta">
              <Button tag={Link} to="/bio" color="dark" className="home-btn">
                About Me
              </Button>
              <Button tag={Link} to="/contact" outline color="dark" className="home-btn">
                Get In Touch
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
