function Membership() {
  return (
    <section id="membership" className="membership">

      <h2>Membership Plans</h2>

      <div className="plans-grid">

        <div className="plan-card">
          <h3>Basic</h3>
          <h1>₹999</h1>
          <p>Per Month</p>

          <ul>
            <li>Gym Access</li>
            <li>Locker Facility</li>
            <li>Basic Support</li>
          </ul>

          <button>Choose Plan</button>
        </div>

        <div className="plan-card featured">
          <h3>Premium</h3>
          <h1>₹1999</h1>
          <p>Per Month</p>

          <ul>
            <li>Gym Access</li>
            <li>Personal Trainer</li>
            <li>Diet Plan</li>
            <li>Locker Facility</li>
          </ul>

          <button>Choose Plan</button>
        </div>

        <div className="plan-card">
          <h3>Elite</h3>
          <h1>₹2999</h1>
          <p>Per Month</p>

          <ul>
            <li>All Premium Features</li>
            <li>1-on-1 Coaching</li>
            <li>Custom Workout Plan</li>
            <li>Priority Support</li>
          </ul>

          <button>Choose Plan</button>
        </div>

      </div>

    </section>
  );
}

export default Membership;