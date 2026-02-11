import React from "react";

const Contact = () => {
  return (
    <div className="bg-light py-5" style={{ minHeight: "100vh" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <h1 className="display-4 fw-bold text-primary text-center mb-5">
              Contact Us
            </h1>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="card shadow-sm h-100">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                className="card-img-top"
                alt="Poland Regional High School Building"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h2 className="card-title h4 fw-bold mb-3">
                  Poland Regional High School
                </h2>

                <div className="mb-3">
                  <p className="mb-1 fw-semibold">1457 Maine Street</p>
                  <p className="mb-3 fw-semibold">Poland, ME 04274</p>
                </div>

                <div className="mb-3">
                  <p className="mb-2">
                    <span className="fw-bold">Principal:</span> Erik Anderson
                    <br />
                    <a
                      href="mailto:eanderson@rsu16.org"
                      className="text-decoration-none small"
                    >
                      eanderson@rsu16.org
                    </a>
                  </p>

                  <p className="mb-2">
                    <span className="fw-bold">Assistant Principal:</span>{" "}
                    Katrina Meader
                    <br />
                    <a
                      href="mailto:kmeader@rsu16.org"
                      className="text-decoration-none small"
                    >
                      kmeader@rsu16.org
                    </a>
                  </p>

                  <p className="mb-3">
                    <span className="fw-bold">Administrative Assistant:</span>{" "}
                    Michele Picard
                    <br />
                    <a
                      href="mailto:mpicard@rsu16.org"
                      className="text-decoration-none small"
                    >
                      mpicard@rsu16.org
                    </a>
                  </p>
                </div>

                <div className="border-top pt-3">
                  <p className="mb-1">
                    <span className="fw-bold">Phone:</span> 207-998-5400
                  </p>
                  <p className="mb-0">
                    <span className="fw-bold">Fax:</span> 207-998-5060
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h3 className="card-title h4 fw-semibold mb-4">
                  Send us a Message
                </h3>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your full name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Message subject"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message *</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  onClick={() =>
                    alert("Message functionality would be implemented here")
                  }
                  className="btn btn-primary w-100 fw-semibold"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h3 className="card-title h5 mb-1">Find Us on the Map</h3>
                <p className="mb-0 small opacity-75">
                  Poland Regional High School - 1457 Maine St, Poland, ME 04274
                </p>
              </div>

              <div className="card-footer bg-light text-center">
                <div
                  style={{
                    borderRadius: "8px",
                    overflow: "hidden",
                    height: "300px",
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2871.689982620522!2d-70.39585852388954!3d44.061618971093074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cb26db198a00f11%3A0xc6cd72c0f43d66f2!2sPoland%20Regional%20High%20School!5e0!3m2!1sen!2spl!4v1691778577092!5m2!1sen!2spl"
                    width="1280"
                    height="720"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div className="row mt-4">
                  <div className="col-12">
                    <div className="alert alert-info text-center">
                      <h5 className="alert-heading">School Hours</h5>
                      <p className="mb-1 fw-semibold">
                        Monday - Friday: 7:30 AM - 3:00 PM
                      </p>
                      <p className="mb-0 small">
                        Office hours may vary. Please call ahead to confirm
                        availability.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
