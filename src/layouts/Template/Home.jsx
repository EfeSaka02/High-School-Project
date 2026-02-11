import React from "react";

const Home = () => {
  const newsItems = [
    {
      date: "September 1, 2025",
      title: "School Opening Ceremony",
      description:
        "Join us for the official opening ceremony marking the start of our new academic year.",
    },
    {
      date: "September 15, 2025",
      title: "Graduation Ceremony Details Announced",
      description:
        "Important information about this year's graduation ceremony has been released.",
    },
    {
      date: "November 20, 2025",
      title: "Science Fair Winners Announced",
      description:
        "Congratulations to all participants and winners of our annual science fair competition.",
    },
  ];

  return (
    <div>
      <div
        className="bg-primary text-white py-5"
        style={{
          background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)",
          minHeight: "70vh",
        }}
      >
        <div className="container h-100 d-flex align-items-center">
          <div className="row w-100 justify-content-center text-center">
            <div className="col-lg-10">
              <h1 className="display-2 fw-bold mb-4 animate__animated animate__fadeInUp">
                Poland Regional High School
              </h1>
              <p className="lead fs-3 mb-4 lh-lg opacity-90">
                Established by the Maine State Legislature in 1993, we are the
                largest statewide education nonprofit in Maine, partnering with
                schools to help students achieve their goals.
              </p>
              <div className="mt-5">
                <button className="btn btn-light btn-lg px-4 py-2 me-3 shadow">
                  <i className="fas fa-graduation-cap me-2"></i>
                  Learn More
                </button>
                <button className="btn btn-outline-light btn-lg px-4 py-2 shadow">
                  <i className="fas fa-phone me-2"></i>
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-5 shadow-sm">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 col-6 mb-3 mb-md-0">
              <div className="px-2 py-4">
                <i className="fas fa-users text-primary display-4 mb-3"></i>
                <h3 className="fw-bold text-primary">800+</h3>
                <p className="text-muted mb-0">Students</p>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-3 mb-md-0">
              <div className="p-3">
                <i className="fas fa-chalkboard-teacher text-success display-4 mb-3"></i>
                <h3 className="fw-semibold text-success">50+</h3>
                <p className="text-muted mb-0">Teachers</p>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-3 mb-md-0">
              <div className="p-4 py-2">
                <i className="fas fa-book text-warning display-4 mb-3"></i>
                <h3 className="fw-bold text-warning">25+</h3>
                <p className="text-muted mb-0">Programs</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="p-4">
                <i className="fas fa-calendar text-info display-4 mb-3"></i>
                <h3 className="fw-semibold text-info">30+</h3>
                <p className="text-muted mb-0">Years</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="position-relative">
                <img
                  src="https://images.squarespace-cdn.com/content/v1/61fd5bbf6f0c8b5b014f21f8/fb2aa106-ca21-4b5c-b68a-a0159694f8be/College+Students.png?format=2500w"
                  alt="College Students"
                  className="img-fluid rounded-4 shadow-lg"
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ps-lg-4">
                <div className="card border-0 shadow-lg bg-white h-100">
                  <div className="card-body p-5">
                    <div className="d-flex align-items-center mb-4">
                      <div className="bg-primary rounded-circle p-3 me-3">
                        <i className="fas fa-quote-left text-white"></i>
                      </div>
                      <h3 className="card-title fw-bold text-dark mb-0">
                        Student Testimonial
                      </h3>
                    </div>

                    <blockquote className="blockquote mb-4">
                      <p className="fs-5 text-muted lh-lg fst-italic">
                        "PRHS helped me discover my potential, communicate
                        better, and find confidence in myself. I didn't think I
                        could do it, but now I can."
                      </p>
                    </blockquote>

                    <div className="d-flex align-items-center">
                      <div
                        className="bg-primary rounded-circle me-3"
                        style={{ width: "50px", height: "50px" }}
                      >
                        <div className="d-flex align-items-center justify-content-center h-100">
                          <i className="fas fa-user text-white"></i>
                        </div>
                      </div>
                      <div>
                        <cite className="text-primary fw-bold">
                          PRHS Student
                        </cite>
                        <p className="text-muted small mb-0">Class of 2025</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-12 text-center mb-5">
              <h2 className="display-5 fw-bold text-dark mb-3">
                Why Choose PRHS?
              </h2>
              <p className="lead text-muted">
                Discover what makes our school special
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <i
                      className="fas fa-graduation-cap text-primary"
                      style={{ fontSize: "3rem" }}
                    ></i>

                    <i className="fas fa-graduation-cap text-primary display-6"></i>
                  </div>
                  <h5 className="card-title fw-bold">
                    Excellence in Education
                  </h5>
                  <p className="card-text text-muted">
                    Providing top-tier education with modern facilities and
                    experienced teachers.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <i
                      className="fas fa-graduation-cap text-primary"
                      style={{ fontSize: "3rem" }}
                    ></i>
                    <i className="fas fa-users text-success display-6"></i>
                  </div>
                  <h5 className="card-title fw-bold">Community Focus</h5>
                  <p className="card-text text-muted">
                    Building strong connections between students, families, and
                    the local community.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    {" "}
                    <i
                      className="fas fa-graduation-cap text-primary"
                      style={{ fontSize: "3rem" }}
                    ></i>
                    <i className="fas fa-trophy text-warning display-6"></i>
                  </div>
                  <h5 className="card-title fw-bold">Student Success</h5>
                  <p className="card-text text-muted">
                    Helping every student reach their full potential through
                    personalized support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-5 bg-white">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h2 className="display-5 fw-bold text-dark mb-3">Latest News</h2>
              <p className="lead text-muted">
                Stay updated with our recent announcements
              </p>
              <hr className="w-25 mx-auto border-primary border-3" />
            </div>
          </div>

          <div className="row">
            {newsItems.map((news, index) => (
              <div key={index} className="col-lg-4 mb-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="bg-primary rounded-circle me-3 p-2">
                        <i className="fas fa-calendar-alt text-white small"></i>
                      </div>
                      <small className="text-primary fw-semibold">
                        {news.date}
                      </small>
                    </div>

                    <h5 className="card-title fw-bold mb-3">{news.title}</h5>
                    <p className="card-text text-muted">{news.description}</p>

                    <button className="btn btn-outline-primary btn-sm mt-auto">
                      Read More <i className="fas fa-arrow-right ms-1"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <a href="/news" className="btn btn-primary btn-lg px-4 shadow">
              <i className="fas fa-newspaper me-2"></i>
              View All News
            </a>
          </div>
        </div>
      </div>

      <div className="bg-primary text-white py-5">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h3 className="display-6 fw-bold mb-3">
                Ready to Join Our Community?
              </h3>
              <p className="lead mb-4 opacity-90">
                Take the first step towards an excellent education at Poland
                Regional High School.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <button className="btn btn-light btn-lg px-4">
                  <i className="fas fa-file-alt me-2"></i>
                  Apply Now
                </button>
                <button className="btn btn-outline-light btn-lg px-4">
                  <i className="fas fa-calendar me-2"></i>
                  Schedule Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
