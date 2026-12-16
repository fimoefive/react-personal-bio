import React from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody
} from 'reactstrap';
import './comStyles/experience.scss';

export default function Experience() {
  return (
    <Container className="bio-container">
      <Row className="justify-content-center">
        <Col md="12" lg="10" xl="9">
          <Card className="bio-card shadow-sm">
            <CardBody className="text-left p-4 p-md-5">
              <h1 className="experience-title text-center">IT EXPERIENCE</h1>

              <div className="resume-container">
                {/* Summary */}
                <section className="resume-summary">
                  <p>
                    Application Support Analyst and Full-Stack Developer with nearly 5 years of
                    enterprise experience safeguarding operational stability, SLA adherence, and
                    high-availability web systems across the healthcare, insurance, sales, and
                    financial sectors. Proven track record in rapid incident triage, log and APM
                    analysis (Dynatrace), relational SQL auditing, and cross-team escalation,
                    backed by deep hands-on engineering expertise across Java/Spring Boot,
                    C#/.NET, ASP.NET, Angular, REACT.JS, and IBM DB2.
                  </p>
                </section>

                {/* Technical Skills */}
                <section className="resume-skills">
                  <h6 className="bio-tagline">TECHNICAL SKILLS</h6>
                  <ul className="skills-list">
                    <li>
                      <strong>Languages &amp; Frameworks:</strong> C#/.NET | .NET Core | ASP.NET |
                      VB.NET | ASP Classic | Java (8+) | Spring Boot | TypeScript | JavaScript |
                      Angular | REACT.JS (v17+) | JSP | jQuery | HTML5 | CSS / SCSS
                    </li>
                    <li>
                      <strong>Data &amp; Databases:</strong> IBM DB2 | SQL Server | MySQL | T-SQL |
                      Schema Design &amp; Data Migrations | SSMS | DBeaver | MySQL Workbench
                    </li>
                    <li>
                      <strong>Support, APM &amp; DevOps:</strong> ServiceNow | Citrix Cloud |
                      Dynatrace | Epic | Hyland OnBase (Unity Client) | Active Directory | Git |
                      GitHub Actions | Azure | CI/CD Pipelines | Maven | Gradle | NPM | Bash |
                      Jira | ConfigCat | Postman
                    </li>
                    <li>
                      <strong>Methodologies:</strong> Incident Triage &amp; Root-Cause Analysis |
                      SLA Adherence | Agile / Scrum | Test-Driven Development (TDD) | Unit &amp;
                      End-to-End Testing (Jest, JUnit)
                    </li>
                  </ul>
                </section>

                {/* Professional Experience */}
                <section className="resume-experience">
                  <h6 className="bio-tagline">PROFESSIONAL EXPERIENCE</h6>

                  <article className="job-entry">
                    <div className="job-header">
                      <h5 className="job-title">
                        Application Support Analyst II | CSI, Brentwood, TN
                      </h5>
                      {' '}
                      <span className="job-dates">August 2026 – Present</span>
                    </div>
                    <ul className="job-duties">
                      <li>
                        Execute root-cause analysis and software triage for high-availability
                        enterprise software systems, maintaining strict uptime SLAs using
                        ServiceNow and Citrix Cloud frameworks.
                      </li>
                      <li>
                        Manage Active Directory permissions, deployment configurations, system
                        maintenance, and backend support for Epic and the Hyland OnBase Unity
                        Client ECM platform and its integrated core data layers.
                      </li>
                      <li>
                        Write complex relational SQL queries to audit transactional data tables,
                        resolve system inconsistencies, and optimize performance across database
                        layers.
                      </li>
                    </ul>
                  </article>

                  <article className="job-entry">
                    <div className="job-header">
                      <h5 className="job-title">
                        Application Developer | Tennessee Farm Bureau Insurance, Columbia, TN
                      </h5>
                      {' '}
                      <span className="job-dates">March 2023 – August 2026</span>
                    </div>
                    <ul className="job-duties">
                      <li>
                        Engineered dynamic payment processing components using Angular and
                        TypeScript, integrating ConfigCat feature flagging to streamline CI/CD
                        delivery and toggle dynamic organization forms.
                      </li>
                      <li>
                        Collaborated directly with Database Administrators (DBAs) to design and
                        scale IBM DB2, MySQL, and SQL Server schemas, introducing new column
                        architectures to capture payment configurations.
                      </li>
                      <li>
                        Architected and maintained critical Java Spring Boot APIs and REACT.JS
                        (v17+) interfaces driving core insurance workflows, enabling agents to
                        process real-time quotes, endorsements, and policy rewrites.
                      </li>
                      <li>
                        Developed cross-departmental features and maintained internal company
                        intranet web pages for Tennessee Farm Bureau using ASP.NET and C#.
                      </li>
                      <li>
                        Built robust test suites using Jest and JUnit to enforce front- and backend
                        validation requirements, decreasing production bugs and boosting
                        application reliability.
                      </li>
                      <li>
                        Monitored application health, logs, and performance using Dynatrace,
                        ensuring rapid troubleshooting and cross-team escalation of distributed
                        microservices while supporting legacy Java 8/JSP modules and vendor
                        black-box integrations.
                      </li>
                    </ul>
                  </article>

                  <article className="job-entry">
                    <div className="job-header">
                      <h5 className="job-title">
                        Application Programmer | Tom James Company, Franklin, TN
                      </h5>
                      {' '}
                      <span className="job-dates">May 2022 – March 2023</span>
                    </div>
                    <ul className="job-duties">
                      <li>
                        Developed internal company intranet applications and core business
                        features across multiple corporate departments using ASP.NET, C#, VB.NET,
                        and ASP Classic.
                      </li>
                      <li>
                        Integrated third-party web services and RESTful data payloads using JSON,
                        JavaScript, and jQuery, navigating vendor black-box system constraints via
                        precise issue-ticket tracking.
                      </li>
                      <li>
                        Optimized backend data retrieval by writing and tuning IBM DB2 SQL queries
                        to interface seamlessly with server-side business logic.
                      </li>
                    </ul>
                  </article>
                </section>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
