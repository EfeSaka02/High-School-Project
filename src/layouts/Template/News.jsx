import React from "react";

const News = () => {
  const newsItems = [
    {
      id: 1,
      image: "/images/images8.jpg",
      title:
        "Craig Larrabe Honored by Maine School Superintendants Association for Statewide Impact",
      content:
        "Craig Larrabe, President & CEO of JMG, received the 2025 Maine School Superintendants Association Distinguished Service Award. This recognition Presented during MSSA's annual awards banquet, this award honors individuals whose work has made a profound and lasting impact on public education in Maine. This recognition from Maine's superintendants affirms what so many educatiors and partners already know: Craig's dedication to Maine's students and communities is helping shape the future of our state, one student at a time.",
      date: "January 15, 2025",
      category: "Awards",
    },
    {
      id: 2,
      image: "/images/images7.jpg",
      title: "Classroom Spotlight",
      content:
        "We are thrilled to spotlight our incredible JMG students at Sanford Middle School, whose leadership, problem-solving skills, and commitment to their peers are making a real difference through the Snack Dash initiative. Under the guidance of JMG Specialist Tara Houle, these students have transformed a classroom conversation into a lasting program that combats hunger in their school community.",
      date: "January 10, 2025",
      category: "Student Life",
    },
    {
      id: 3,
      image: "/images/gorsel copy.jpg",
      title: "Shaping Maine's Future: JMG Featured in Newsweek",
      content:
        "JMG is proud to share a defining moment in our journey-our story has been featured in Newsweek. This national recognition highlights the critical role JMG plays in shaping Maine's future by equipping over 12,000 students annually with the skills and confidence to succeed in education, careers, and life.",
      date: "January 5, 2025",
      category: "Media",
    },
  ];

  const getBadgeColor = (category) => {
    if (category === "awards") return "warning";
    if (category === "student-life") return "success";
    if (category === "media") return "info";
    return "primary";
  };

  return (
    <div className="bg-light py-5" style={{ minHeight: "100vh" }}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-12">
            <div className="text-center mb-4">
              <h1 className="display-4 fw-bold text-primary mb-3">
                School News
              </h1>
              <p className="lead text-muted">
                Stay updated with the latest happenings at Poland Regional High
                School
              </p>
              <hr className="w-25 mx-auto border-primary border-3" />
            </div>

            <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
              <span className="badge bg-primary px-3 py-2">All News</span>
              <span className="badge bg-light text-dark border px-3 py-2">
                Awards
              </span>
              <span className="badge bg-success px-3 py-2">Student Life</span>
              <span className="badge bg-info px-3 py-2">Media</span>
            </div>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-12">
            <div className="card shadow-lg border-0 overflow-hidden">
              <div className="row g-0">
                <div className="col-lg-5">
                  <img
                    src={newsItems[0].image}
                    className="img-fluid h-100 w-100"
                    alt={newsItems[0].title}
                    style={{ objectFit: "cover", minHeight: "300px" }}
                  />
                </div>
                <div className="col-lg-7">
                  <div className="card-body h-100 d-flex flex-column p-4 p-lg-5">
                    <div className="d-flex align-items-center mb-3">
                      <span
                        className={`badge ${getBadgeColor(
                          newsItems[0].category
                        )} me-2 px-3 py-2`}
                      >
                        Featured
                      </span>
                      <span className="badge bg-light text-dark border px-3 py-2">
                        {newsItems[0].category}
                      </span>
                    </div>

                    <h2 className="card-title h3 fw-bold mb-3 text-dark">
                      {newsItems[0].title}
                    </h2>

                    <p className="card-text text-muted flex-grow-1 lh-lg">
                      {newsItems[0].content.substring(0, 200)}...
                    </p>

                    <div className="d-flex justify-content-between align-items-center mt-4">
                      <small className="text-muted">
                        <i className="fas fa-calendar me-1"></i>
                        {newsItems[0].date}
                      </small>
                      <button className="btn btn-primary">
                        Read More <i className="fas fa-arrow-right ms-1"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {newsItems.slice(1).map((news) => (
            <div key={news.id} className="col-lg-6 mb-4">
              <div className="card shadow-sm border-0 h-100 overflow-hidden">
                <img
                  src={news.image}
                  className="card-img-top"
                  alt={news.title}
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span
                      className={`badge ${getBadgeColor(
                        news.category
                      )} px-3 py-2`}
                    >
                      {news.category}
                    </span>
                    <small className="text-muted">
                      <i className="fas fa-calendar me-1"></i>
                      {news.date}
                    </small>
                  </div>

                  <h5 className="card-title fw-bold mb-3">{news.title}</h5>

                  <p className="card-text text-muted flex-grow-1">
                    {news.content.substring(0, 150)}...
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
