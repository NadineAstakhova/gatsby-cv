import React from "react"
import { graphql } from "gatsby"
import Img from "gatsby-image"

import Layout from "../components/layout"
import SEO from "../components/seo"
import Scroller from "../components/scroller"
import PortfolioModal from "../components/portfolio/modal"
import PortfolioCarousel from "../components/portfolio/carousel"
import Image from "../components/image";
import Download from "../components/downloadpdf";

export default class IndexPage extends React.Component {
  constructor(props) {
    super(props)
    Scroller.handleAnchorScroll = Scroller.handleAnchorScroll.bind(this)
    this.state = {
      modalShow: false,
      modalCurrent: 0
    }
    this.handlePortfolioClick = this.handlePortfolioClick.bind(this);
    this.setModal = this.setModal.bind(this);
  }

  handlePortfolioClick(index, e) {
    e.preventDefault();
    this.setModal(true, index);
  }

  setModal(isShown, current) {
    this.setState({
      modalShow: isShown,
      modalCurrent: current
    });
  }

  render() {
    return (
        <Layout>
          <SEO title="Nadiia Astakhova"/>
          <section className="page-section  bg-dark" id="about">
            <div className="container">
              <div className="row justify-content-center">
                <h2 className="text-white mt-0">About me</h2>

              </div>
              <hr className="divider my-4"/>
              <div className="row justify-content-center">
                <div className="col-lg-7">

                  <p className="text-white-50 mb-4">Hi! I'm Nadiia and I'm very glad to see you on my CV site.
                    I'm a senior backend developer with {new Date().getFullYear() - 2017}+ years of commercial experience in PHP (Laravel, Symfony),
                    building microservices and integrations for products in Poland, Germany and the UK.
                    <br/>
                    I work with DDD, event-driven systems, government and payment integrations (Stripe, PayU) and AI-assisted development.
                    I led an integration with <a className="special-link" href="https://www.zus.pl/" target="_blank" rel="noreferrer">ZUS</a> (Polish Social Insurance) that is listed among its trusted integrations.
                    I'm also comfortable on the frontend with Vue.js and React.
                    <br/>
                    My career began in Vinnytsia, Ukraine, with a web application for Donetsk National University, and since 2018 I've been working from Warsaw, Poland.
                    My principle as a developer is to make complicated things simple and efficient.
                    <br/>
                    Outside of work, I enjoy learning languages, playing with my cat, reading books, travelling, watching movies and taking pictures (if you want, you could explore my pictures <a className="special-link" href="https://www.pexels.com/@nadiia-3130737/" target="_blank" rel="noreferrer">here</a>). &#128516;
                  </p>


                </div>
                <div className="col-lg-4 text-center col-about-image">
                  <div className="div-about-image">

                  </div>
                </div>
              </div>
              <hr className="divider my-4"/>
              <div className="row justify-content-center">
                <div className="col-md-1 text-center">
                  <a href="https://www.linkedin.com/in/nadiia-astakhova-015547b0" target="_blank" rel="noreferrer">
                    <i className="fab fa-linkedin fa-3x mb-3 text-muted"></i></a>
                </div>

                <div className="col-md-1 text-center">
                  <a href="https://github.com/NadineAstakhova" target="_blank" rel="noreferrer">
                    <i className="fab fa-github-square fa-3x mb-3 text-muted"></i></a>
                </div>
              </div>
            </div>
          </section>

          <section className="page-section" id="experience">
            <div className="container">
              <h2 className="text-center mt-0">MY EXPERIENCE</h2>
              <hr className="divider my-4"/>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-3">JIT TEAM</h3>
                    <p className="h5 mb-2">Senior PHP Developer</p>
                    <div className="text-muted mb-0">
                      <p className="mb-2">Backend services for events, bookings, transactions and pricing of a large-scale UK parking platform serving millions of end users.</p>
                      <ul className="pl-3">
                        <li>Resolved a major payment incident in which ownership-transfer transactions for event parking purchases were ignored: designed the fix, aligned requirements with the finance team, tested it and took it to production.</li>
                        <li>Owned the event parking management module end to end in a small cross-functional team: proposed extracting events into a separate module instead of rewriting existing code, and took it from design to production.</li>
                        <li>Built service communication and async processing: gRPC between the Laravel monolith and Go services, booking events via Google Cloud Pub/Sub, background jobs on AWS SQS and Laravel Horizon; integrations with external systems such as <a href="https://iterable.com/" target="_blank" rel="noreferrer">Iterable</a>; metrics in Grafana.</li>
                        <li>Designed and developed a Go microservice for pricing business logic using AI-assisted development.</li>
                        <li>Established the team's AI-assisted development standards with Claude and Codex: custom skills, rules and guidelines that improve code quality and consistency.</li>
                        <li>Wrote unit and integration tests (PHPUnit) and reviewed code.</li>
                      </ul>
                      <p className="mb-0"><em>PHP 8.4, Laravel 12, MySQL, PostgreSQL, Go, gRPC, Google Cloud Pub/Sub, AWS SQS, React</em></p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Mar 2026 - Jan 2027</h3>
                    <p className="mb-2 text-muted">Warsaw, Poland (remote)</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-3">PUZZLETAX</h3>
                    <p className="h5 mb-2">Senior Full-Stack Engineer</p>
                    <div className="text-muted mb-0">
                      <p className="mb-2"><a href="https://puzzletax.pl/" target="_blank" rel="noreferrer">PuzzleTax</a> is a platform of 11 microservices that lets accounting firms and their clients handle bookkeeping and HR in one place. Built in a team of 5 developers with DDD, a choreography-based saga and asynchronous processing via message queues.</p>
                      <ul className="pl-3">
                        <li>Owned the <a href="https://www.zus.pl/" target="_blank" rel="noreferrer">ZUS</a> integration end to end, from design to production: all social insurance declarations (DRA, RSA and others) are submitted automatically with no manual filing; PuzzleTax is listed among ZUS trusted integrations.</li>
                        <li>Worked on the API gateway between the frontend and backend services, and on the bookkeeping, staff management and PDF generation services.</li>
                        <li>Moved search from database queries to Elasticsearch, cutting query time from a couple of minutes to a few milliseconds over ~1M records.</li>
                        <li>Integrated external REST APIs: <a href="https://api.stat.gov.pl/" target="_blank" rel="noreferrer">GUS</a> company registry, Open Banking and postal code API.</li>
                        <li>Built an internal Java application for electronic document signing, used by accounting firms on the platform.</li>
                      </ul>
                      <p className="mb-0"><em>PHP 8.3, Laravel 10, MySQL, Elasticsearch, RabbitMQ, Vue.js, AWS, Kubernetes, Java</em></p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Mar 2024 - Mar 2026</h3>
                    <p className="mb-2 text-muted">Warsaw, Poland (remote)</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-3">FAAREN</h3>
                    <p className="h5 mb-2">Software Developer</p>
                    <div className="text-muted mb-0">
                      <p className="mb-2">An international car subscription platform operating in Germany and the USA: <a href="https://faaren.com/" target="_blank" rel="noreferrer">FAAREN marketplace</a> and a <a href="https://faaren-group.com/en/" target="_blank" rel="noreferrer">white label solution for car dealers</a>.</p>
                      <ul className="pl-3">
                        <li>Developed the CRM, customer portal, REST API and transactional emails.</li>
                        <li>Implemented payment processing with <a href="https://stripe.com/" target="_blank" rel="noreferrer">Stripe</a>.</li>
                        <li>Integrated the feature management platform <a href="https://launchdarkly.com/" target="_blank" rel="noreferrer">LaunchDarkly</a> and the cloud-based localization tool <a href="https://lokalise.com/" target="_blank" rel="noreferrer">Lokalise</a>.</li>
                        <li>Built microservices with a central configuration service, communicating via webhooks (<a href="https://github.com/spatie" target="_blank" rel="noreferrer">Spatie Laravel Webhook</a>) and message queues (RabbitMQ); optimized API and database queries with Redis caching.</li>
                        <li>Mentored junior and mid developers through code reviews and onboarding.</li>
                      </ul>
                      <p className="mb-0"><em>Laravel, Symfony, MySQL, MongoDB, Redis, RabbitMQ, Vue.js</em></p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Jan 2023 - Nov 2023</h3>
                    <p className="mb-2 text-muted">Würzburg, Germany (remote)</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-3">Rockitworks</h3>
                    <p className="h5 mb-2">Software Developer</p>
                    <div className="text-muted mb-0">
                      <ul className="pl-3">
                        <li>Built a REST API for a data-driven contract management system using Laravel (for <a href="https://pergam.in/en/home/" target="_blank" rel="noreferrer">Pergamin</a>).</li>
                        <li>Delivered the API and CRM for a large supermarket network using Zend and Symfony (for <a href="https://www.biedronka.pl/pl" target="_blank" rel="noreferrer">Biedronka</a> by Isobar).</li>
                        <li>Implemented microservices that analyse social media (YouTube, Facebook) for internal clients of <a href="https://www.dentsu.com/pl/pl" target="_blank" rel="noreferrer">Dentsu Poland</a> using Laravel and Symfony.</li>
                        <li>Created the CMS and client side of websites for mobile network operators (for NextMobile).</li>
                        <li>Integrated AWS, Google Analytics, SMTP, SOAP, EmailLabs, SMSApi, Asseco, payment systems (PayU, eCard) and external REST APIs; worked with Docker.</li>
                        <li>Worked on Java projects with Spring Framework and ReactJS, including the photo editing module in the <a href="https://www.wtp.waw.pl/en/warsaw-city-card/" target="_blank" rel="noreferrer">Warsaw City Card</a> order form.</li>
                      </ul>
                      <p className="mb-0"><em>PHP 5.5 - 8.0, Laravel, Symfony, Zend Framework 2, MySQL, Docker, Java (Spring), React</em></p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Jan 2018 - Dec 2022</h3>
                    <p className="mb-2 text-muted">Warsaw, Poland</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-3">Donetsk National University</h3>
                    <p className="h5 mb-2">IT Staff, Computer Technology Department</p>
                    <div className="text-muted mb-0">
                      <ul className="pl-3">
                        <li>Built a remote lab control system for students. It started as my coursework, and the department offered to finalize it and launch it inside the Faculty.</li>
                      </ul>
                      <p className="mb-0"><em>PHP, Yii2, JavaScript, HTML5, CSS3, MySQL, PHPUnit</em></p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Jul 2017 - Dec 2017</h3>
                    <p className="mb-2 text-muted">Vinnytsia, Ukraine</p>
                  </div>
                </div>
              </div>
              <div className="row align-items-center justify-content-center mt-5">
                <div className="col-lg-8 align-self-baseline text-center">
                  <Download/>
                </div>
              </div>
            </div>
          </section>

          <section id="portfolio">
            <div className="container-fluid p-0">
              <div className="row no-gutters">
                <div className="col-lg-4 col-sm-6">
                  <a className="portfolio-box" href="img/portfolio/fullsize/1.jpg" onClick={this.handlePortfolioClick.bind(this, 0)}>
                    <Img fluid={this.props.data.images.edges[0].node.childImageSharp.fluid}/>
                    <div className="portfolio-box-caption">
                      <div className="project-category text-white-50">
                        Category
                      </div>
                      <div className="project-name">
                        Project Name
                      </div>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <a className="portfolio-box" href="img/portfolio/fullsize/2.jpg" onClick={this.handlePortfolioClick.bind(this, 1)}>
                    <Img fluid={this.props.data.images.edges[1].node.childImageSharp.fluid}/>
                    <div className="portfolio-box-caption">
                      <div className="project-category text-white-50">
                        Category
                      </div>
                      <div className="project-name">
                        Project Name
                      </div>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <a className="portfolio-box" href="img/portfolio/fullsize/3.jpg" onClick={this.handlePortfolioClick.bind(this, 2)}>
                    <Img fluid={this.props.data.images.edges[2].node.childImageSharp.fluid}/>
                    <div className="portfolio-box-caption">
                      <div className="project-category text-white-50">
                        Category
                      </div>
                      <div className="project-name">
                        Project Name
                      </div>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <a className="portfolio-box" href="images/portfolio/fullsize/4.jpg" onClick={this.handlePortfolioClick.bind(this, 3)}>
                    <Img fluid={this.props.data.images.edges[3].node.childImageSharp.fluid}/>
                    <div className="portfolio-box-caption">
                      <div className="project-category text-white-50">
                        Category
                      </div>
                      <div className="project-name">
                        Project Name
                      </div>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <a className="portfolio-box" href="img/portfolio/fullsize/5.jpg" onClick={this.handlePortfolioClick.bind(this, 4)}>
                    <Img fluid={this.props.data.images.edges[4].node.childImageSharp.fluid}/>
                    <div className="portfolio-box-caption">
                      <div className="project-category text-white-50">
                        Category
                      </div>
                      <div className="project-name">
                        Project Name
                      </div>
                    </div>
                  </a>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <a className="portfolio-box" href="img/portfolio/fullsize/6.jpg" onClick={this.handlePortfolioClick.bind(this, 5)}>
                    <Img fluid={this.props.data.images.edges[5].node.childImageSharp.fluid}/>
                    <div className="portfolio-box-caption p-3">
                      <div className="project-category text-white-50">
                        Category
                      </div>
                      <div className="project-name">
                        Project Name
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="page-section bg-dark text-white" id="education">
            <div className="container text-center">
              <h2 className="mb-4">MY EDUCATION</h2>
              <hr className="divider my-4"/>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Donetsk National University</h3>
                    <p className="text-muted mb-0">Master's degree in Computer Science and Information Technology (with honours), Faculty of Physics and Technology</p>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">2017-2019</h3>
                    <p className="text-muted mb-0">Vinnytsia, Ukraine</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8 col-md-6 text-left">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">Donetsk National University</h3>
                    <p className="text-muted mb-0">Bachelor's degree in Computer Science (with honours), Faculty of Physics and Technology</p>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 text-right">
                  <div className="mt-5">
                    <h3 className="h4 mb-2">2013-2017</h3>
                    <p className="text-muted mb-0">Vinnytsia, Ukraine</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="page-section" id="technologies">
            <div className="container">
              <h2 className="text-center mt-0">MY TECH STACK</h2>
              <hr className="divider my-4"/>
              <div className="row justify-content-center">
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-php fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">PHP 8.4, Yii2, Zend Framework, Composer</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-laravel fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Laravel 5 - 12, Eloquent, Horizon</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-symfony fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Symfony 3 - 7, Doctrine</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-vial fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">PHPUnit, PHPStan, Psalm</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-database fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-project-diagram fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Microservices, modular monolith, DDD, Saga pattern, REST, OpenAPI</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-exchange-alt fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">RabbitMQ, gRPC, webhooks</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-aws fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">AWS: SQS, S3, ECS, CloudWatch</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-google fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Google Cloud: Pub/Sub</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-docker fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Docker, Kubernetes</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-infinity fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">CI/CD: GitHub Actions, GitLab CI</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-vuejs fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Vue.js</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-react fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">React</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-js-square fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">JavaScript, HTML5, CSS</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-robot fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">AI-assisted development: Claude, Codex, Cursor</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-plug fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Integrations: ZUS, GUS API, Stripe, PayU, Iterable, LaunchDarkly</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fa fa-code fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Go</p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 text-center">
                  <div className="mt-5">
                    <i className="fab fa-java fa-4x text-primary mb-4"></i>
                    <p className="text-muted mb-0">Java (Spring)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="page-section bg-dark text-white" id="other">
            <div className="container text-center">
              <h2 className="mb-4">SPECIAL SKILLS</h2>
              <hr className="divider my-4"/>
              <p className="text-muted mb-0">Language skills:</p>
              <hr className="divider my-4"/>

              <div className="row lang-row">
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <h3 className="h4 mb-2">English</h3>
                    <p className="text-muted mb-0">B2</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <h3 className="h4 mb-2">Polish</h3>
                    <p className="text-muted mb-0">B2</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <h3 className="h4 mb-2">French</h3>
                    <p className="text-muted mb-0">A2</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <h3 className="h4 mb-2">Ukrainian</h3>
                    <p className="text-muted mb-0">Native</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <h3 className="h4 mb-2">Russian</h3>
                    <p className="text-muted mb-0">Native</p>
                  </div>
                </div>
              </div>

              <hr className="divider my-4"/>
              <p className="text-muted mb-0">Other skills</p>
              <hr className="divider my-4"/>

              <div className="row lang-row">
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <i className="fab fa-github fa-3x mb-3"></i>
                    <p className="text-muted mb-0">GitHub, GitLab</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <i className="fa fa-users fa-3x mb-3"></i>
                    <p className="text-muted mb-0">Mentoring, code review</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <i className="fa fa-tasks fa-3x mb-3"></i>
                    <p className="text-muted mb-0">Agile / Scrum, Jira</p>
                  </div>
                </div>

                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <i className="fa fa-bug fa-3x mb-3"></i>
                    <p className="text-muted mb-0">Debugging, production incidents</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 text-center lang-col">
                  <div className="mt-6">
                    <i className="fa fa-file-alt fa-3x mb-3"></i>
                    <p className="text-muted mb-0">Technical documentation, OpenAPI / Swagger</p>
                  </div>
                </div>


              </div>
            </div>
          </section>

          <section className="page-section" id="contact">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-8 text-center">
                  <h2 className="mt-0">CONTACT ME</h2>
                  <hr className="divider my-4"/>
                  <p className="text-muted mb-5">If you have a question or a job offer, send me an
                    email
                    and I will get back to you as soon as possible!</p>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-lg-4 text-center">
                  <i className="fas fa-envelope fa-3x mb-3 text-muted"></i>
                  <a className="d-block" href="mailto:nadine.astakhova@gmail.com">nadine.astakhova@gmail.com</a>
                </div>

              </div>
            </div>
          </section>
          <PortfolioModal show={this.state.modalShow} onHide={() => this.setModal(false, 0)}>
            <PortfolioCarousel images={this.props.data.images.edges} current={this.state.modalCurrent}/>
          </PortfolioModal>
        </Layout>
    )
  }
}


export const imageData = graphql`
  query {
    images: allFile(filter: {relativePath: {glob: "portfolio/fullsize/*.jpg"}}, sort: {fields: name}) {
      edges {
        node {
          childImageSharp {
            fluid {
              ...GatsbyImageSharpFluid
            }
          }
        }
      }
    }
  }
`