import React from "react";

const Gallery = () => {
  const images = [
    {
      src: "https://images.squarespace-cdn.com/content/v1/61fd5bbf6f0c8b5b014f21f8/66da1a80-e0d9-4c8c-ac6d-8ea5e6fb81a2/Poland+Regional+high+School.jpg",
      title: "Poland Regional High School",
      description:
        "Our beautiful main building where students learn and grow every day.",
    },
    {
      src: "https://inforsu16.weebly.com/uploads/2/8/3/1/2831074/4726006.png?1345356288",
      title: "Modern Library",
      description:
        "A quiet space for studying, research, and accessing thousands of books and digital resources.",
    },
    {
      src: "https://www.rsu16.org/prhs/athletics/files/images/PRHS%20Knights3.jpg?mask=1",
      title: "Sports Hall",
      description:
        "Home to the Knights! Our athletic teams train and compete in this state-of-the-art facility.",
    },
    {
      src: "https://www.rsu16.org/prhs/files/images/landing_banner/LLevesque.jpeg?mask=1",
      title: "Science Laboratory",
      description:
        "Hands-on learning in our fully equipped science labs for chemistry, biology, and physics.",
    },
  ];

  return (
    <div className="bg-light py-5" style={{ minHeight: "100vh" }}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold text-primary mb-3">
              School Gallery
            </h1>
            <p className="lead text-muted">
              Take a visual tour of our beautiful campus and facilities
            </p>
            <hr className="w-25 mx-auto border-primary border-3" />
          </div>
        </div>

        {images.map((image, index) => (
          <div key={index} className="row mb-5 align-items-center">
            <div
              className={`col-lg-6 ${
                index % 2 === 0 ? "order-1" : "order-2 order-lg-2"
              } mb-4 mb-lg-0`}
            >
              <div className="card shadow-lg border-0 overflow-hidden">
                <div className="position-relative">
                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                    className="card-img-top"
                    style={{
                      height: "350px",
                      objectFit: "cover",
                      transition: "transform 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                  />
                  <div
                    className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-0 d-flex align-items-center justify-content-center"
                    style={{ transition: "opacity 0.3s ease" }}
                    onMouseEnter={(e) => (e.target.style.opacity = "0.1")}
                  ></div>
                </div>
              </div>
            </div>

            <div
              className={`col-lg-6 ${
                index % 2 === 0 ? "order-2" : "order-1 order-lg-1"
              }`}
            >
              <div className={`${index % 2 === 0 ? "ps-lg-4" : "pe-lg-4"}`}>
                <div className="d-flex align-items-center mb-3">
                  <span className="badge bg-primary rounded-pill me-3 fs-6 px-3 py-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="h2 fw-bold text-dark mb-0">{image.title}</h3>
                </div>

                <p className="text-muted fs-5 mb-4 lh-lg">
                  {image.description}
                </p>

                <div className="d-flex flex-wrap gap-2">
                  <span className="badge bg-light text-dark border px-3 py-2">
                    <i className="fas fa-camera me-1"></i> Gallery
                  </span>
                  <span className="badge bg-light text-dark border px-3 py-2">
                    <i className="fas fa-school me-1"></i> Campus
                  </span>
                  <span className="badge bg-light text-dark border px-3 py-2">
                    <i className="fas fa-graduation-cap me-1"></i> Education
                  </span>
                </div>

                <div className="mt-4">
                  <div
                    className={`border-3 ${
                      index % 2 === 0
                        ? "border-start border-primary"
                        : "border-end border-primary"
                    } ps-3 pe-3`}
                  >
                    <small className="text-muted fst-italic">
                      "Excellence in education since 1993"
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="row mt-5">
          <div className="col-12">
            <div className="card bg-primary text-white shadow-lg">
              <div className="card-body py-5">
                <div className="row text-center">
                  <div className="col-md-3 col-6 mb-3 mb-md-0">
                    <div className="border-end border-light border-opacity-25 h-100 d-flex flex-column justify-content-center">
                      <h3 className="display-5 fw-bold mb-1">800+</h3>
                      <p className="mb-0 opacity-75">Students</p>
                    </div>
                  </div>
                  <div className="col-md-3 col-6 mb-3 mb-md-0">
                    <div className="border-end border-light border-opacity-25 h-100 d-flex flex-column justify-content-center">
                      <h3 className="display-5 fw-bold mb-1">50+</h3>
                      <p className="mb-0 opacity-75">Teachers</p>
                    </div>
                  </div>
                  <div className="col-md-3 col-6 mb-3 mb-md-0">
                    <div className="border-end border-light border-opacity-25 h-100 d-flex flex-column justify-content-center">
                      <h3 className="display-5 fw-bold mb-1">25+</h3>
                      <p className="mb-0 opacity-75">Programs</p>
                    </div>
                  </div>
                  <div className="col-md-3 col-6">
                    <div className="h-100 d-flex flex-column justify-content-center">
                      <h3 className="display-5 fw-bold mb-1">30+</h3>
                      <p className="mb-0 opacity-75">Years</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="bg-light rounded-4 p-5">
              <h4 className="fw-bold mb-3">Want to Visit Our Campus?</h4>
              <p className="text-muted mb-4">
                Schedule a tour and see our facilities in person!
              </p>
              <button className="btn btn-primary btn-lg px-4">
                <i className="fas fa-calendar me-2"></i>
                Schedule a Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
