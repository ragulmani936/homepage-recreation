
const facilities = [
  ["♙", "1-1 Trainer", "Personal guidance to help you achieve your fitness goals."],
  ["♧", "Nutrition Plan", "Healthy nutrition plans designed for your body."],
  ["♙", "Exclusive Instruments", "Modern equipment for effective workouts."],
  ["♧", "Shower Facility", "Freshen up after your workout."],
  ["▣", "Personal Locker", "Safe and secure personal storage."],
  ["♡", "Fitness Community", "Train together and grow together."]
];

const services = [
  ["Personal Training", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500"],
  ["Fitness Training", "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500"],
  ["Group Fitness Classes", "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500"],
  ["Nutrition Coaching", "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500"]
];

const trainers = [
  ["trainer-1", "Ragul", "Personal Trainer", "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500"],
  ["trainer-2", "Evangelin", "Yoga Trainer", "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500"],
  ["trainer-3", "Ranjith", "Fitness Trainer", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500"],
  ["trainer-4", "Kiran", "Athletic Coach", "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500"]
];

const reviews = [
  ["Vijay", "Joining this gym was one of the best decisions I made. The trainers are amazing!"],
  ["Ajith", "The atmosphere and personal guidance helped me achieve my fitness goals."],
  ["Suriya", "A great place to improve your strength and build a healthier lifestyle."]
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#home">FITBEGIN</a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#facilities">Services</a>
          <a href="#blog">Blog</a>
          <a href="#trainers">Trainers</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-button">JOIN US ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">UNLEASH YOUR POTENTIAL</p>
          <h1>Once you start<br /><span>EXERCISING</span><br />Never Stop</h1>
          <p className="hero-text">
            Start your fitness journey with us. Improve your strength,
            build confidence and create a healthier lifestyle.
          </p>
          <div className="stats">
            <div><strong>500+</strong><small>Happy Members</small></div>
            <div><strong>50+</strong><small>Expert Trainers</small></div>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900" alt="Woman exercising" />
          <div className="hero-badge">🏅 &nbsp; 100% FITNESS</div>
        </div>
      </section>

      <section className="section" id="facilities">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE OFFER</p>
          <h2>Top Facilities</h2>
          <p>Everything you need to start your fitness journey.</p>
        </div>
        <div className="facility-grid">
          {facilities.map((item, i) => (
            <article className="facility-card" key={`facility-${i}`}>
              <div className="facility-icon">{item[0]}</div>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-content">
          <p className="eyebrow">ABOUT FITBEGIN</p>
          <h2>We believe in doing the right thing</h2>
          <p>
            We believe fitness is for everybody. Our mission is to help
            people become stronger, healthier and more confident.
          </p>
          <div className="about-features">
            <div><strong>Growth</strong><p>Build your strength every day.</p></div>
            <div><strong>Nutrition</strong><p>Make healthier choices.</p></div>
          </div>
          <a href="#contact" className="primary-button">Learn More ↗</a>
        </div>
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800" alt="Fitness training" />
        </div>
      </section>

      <section className="section services">
        <div className="section-heading">
          <h2>Services</h2>
          <p>Explore our services and find the right fitness plan.</p>
        </div>
        <div className="service-grid">
          {services.map((service, i) => (
            <article className={`service-card service-${i}`} key={`service-${i}`}>
              <img src={service[1]} alt={service[0]} />
              <h3>{service[0]}</h3>
              <a href="#contact">↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="club-banner">
        <div>
          <p className="eyebrow">WELCOME TO FITBEGIN</p>
          <h2>Build your best body at our <span>fitness club</span></h2>
          <p>Experience professional training, modern equipment and a community that motivates you.</p>
          <a href="#contact" className="primary-button">Explore Now ↗</a>
        </div>
        <div className="club-images">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500" alt="Gym equipment" />
          <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500" alt="Strength training" />
          <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500" alt="Workout session" />
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500" alt="Fitness exercise" />
        </div>
      </section>

      <section className="section trainers" id="trainers">
        <div className="section-heading">
          <h2>Our Trainers</h2>
          <p>Meet our professional fitness experts.</p>
        </div>
        <div className="trainer-grid">
          {trainers.map((trainer) => (
            <article className="trainer-card" key={trainer[0]}>
              <img src={trainer[3]} alt={trainer[1]} />
              <div>
                <h3>{trainer[1]}</h3>
                <p>{trainer[2]}</p>
                <div className="trainer-socials">
                  <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section testimonials">
        <div className="section-heading">
          <h2>Testimonial</h2>
          <p>What our members say about us.</p>
        </div>
        <div className="review-grid">
          {reviews.map((review, i) => (
            <article className={`review-card review-${i}`} key={`review-${i}`}>
              <div className="review-avatar">{review[0][0]}</div>
              <p>"{review[1]}"</p>
              <div className="stars">★★★★★</div>
              <h3>{review[0]}</h3>
              <small>FITBEGIN MEMBER</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section blog" id="blog">
        <div className="blog-heading">
          <h2>BLOG</h2>
          <a href="#contact">Read More ↗</a>
        </div>
        <div className="blog-grid">
          <article className="blog-main">
            <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900" alt="Fitness workout" />
            <h3>BEST FULL-BODY HOME GYM MACHINES!</h3>
            <p>Discover how to build a complete workout routine at home.</p>
          </article>
          <article className="blog-card blog-green">
            <h3>READY, SET, GO! HOW TO START RUNNING TO STAY FIT</h3>
            <p>Simple tips to begin your running journey and stay motivated.</p>
          </article>
          <article className="blog-card blog-blue">
            <img src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600" alt="Woman running" />
            <h3>OVERCOMING LAZINESS IN SPORTS</h3>
          </article>
          <article className="blog-card blog-dark">
            <h3>ATHLETIC TRAINING IS A FIRM HARD STYLE OF TRAINING</h3>
          </article>
          <article className="blog-card blog-purple">
            <h3>Explore Our Fitness Topics</h3>
            <div className="tags">
              <span>Healthy Food</span><span>Weight Loss</span>
              <span>Yoga</span><span>Training</span><span>Exercise</span>
            </div>
          </article>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#home">FITBEGIN</a>
            <p>Start your fitness journey with us. Build strength, confidence and a healthier lifestyle.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#facilities">Facilities</a>
            <a href="#about">About</a>
          </div>
          <div>
            <h3>Company</h3>
            <a href="#trainers">Trainers</a>
            <a href="#contact">Contact</a>
            <a href="#blog">Blog</a>
          </div>
          <div>
            <h3>Get In Touch</h3>
            <p>Join our fitness community and start today.</p>
            <a href="mailto:hello@fitbegin.com">hello@fitbegin.com</a>
          </div>
        </div>
        <p className="copyright">© 2026 FITBEGIN. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
