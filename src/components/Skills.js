import meter1 from "../assets/img/meter1.svg";
import meter2 from "../assets/img/meter2.svg";
import meter3 from "../assets/img/meter3.svg";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import colorSharp from "../assets/img/color-sharp.png";

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx">
              <h2>Skills</h2>

              <p>
                I work with modern frontend and web technologies to build
                responsive, scalable, and user-friendly applications.
              </p>

              <Carousel
                responsive={responsive}
                infinite={true}
                className="owl-carousel owl-theme skill-slider"
              >
                {/* Languages */}
                <div className="item">
                  <img src={meter1} alt="HTML5" />
                  <h5>HTML5</h5>
                </div>

                <div className="item">
                  <img src={meter2} alt="CSS3" />
                  <h5>CSS3</h5>
                </div>

                <div className="item">
                  <img src={meter3} alt="JavaScript" />
                  <h5>JavaScript</h5>
                </div>

                <div className="item">
                  <img src={meter1} alt="TypeScript" />
                  <h5>TypeScript</h5>
                </div>

                <div className="item">
                  <img src={meter2} alt="Python" />
                  <h5>Python</h5>
                </div>

                {/* Frameworks */}
                <div className="item">
                  <img src={meter3} alt="React.js" />
                  <h5>React.js</h5>
                </div>

                <div className="item">
                  <img src={meter1} alt="Angular" />
                  <h5>Angular</h5>
                </div>

                <div className="item">
                  <img src={meter2} alt="Next.js" />
                  <h5>Next.js</h5>
                </div>

                {/* Database */}
                <div className="item">
                  <img src={meter3} alt="SQL" />
                  <h5>SQL</h5>
                </div>

                {/* Tools */}
                <div className="item">
                  <img src={meter1} alt="VS Code" />
                  <h5>VS Code</h5>
                </div>

                <div className="item">
                  <img src={meter2} alt="Chrome DevTools" />
                  <h5>Chrome DevTools</h5>
                </div>

                <div className="item">
                  <img src={meter3} alt="GitHub" />
                  <h5>GitHub</h5>
                </div>

                {/* Deployment */}
                <div className="item">
                  <img src={meter1} alt="Vercel" />
                  <h5>Vercel</h5>
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </div>

      <img
        className="background-image-left"
        src={colorSharp}
        alt="Background decoration"
      />
    </section>
  );
};
