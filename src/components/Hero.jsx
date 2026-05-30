import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <h1>
          Transform Your Body,
          <span> Transform Your Life</span>
        </h1>

        <p>
          Join Titan Fitness and achieve your fitness goals
          with expert trainers, modern equipment, and
          personalized workout plans.
        </p>

        <div className="hero-buttons">

          <button
            className="join-btn"
            onClick={() =>
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Join Now
          </button>

          <button
            className="plan-btn"
            onClick={() =>
              document
                .getElementById("membership")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            View Plans
          </button>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;