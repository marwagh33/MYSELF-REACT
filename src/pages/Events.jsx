function Events() {
  return (
    <main className="page">
      <div className="page-header">
        <p>WHAT'S HAPPENING</p>
        <h1>Events</h1>
      </div>

      <section className="events">
        <div className="event">
          <div className="event-date">
            <strong>28</strong>
            <span>AUG</span>
          </div>

          <div>
            <p>FRIDAY NIGHT</p>
            <h2>Midnight Sessions</h2>
            <span>Live DJ · 10PM — 2AM</span>
          </div>
        </div>

        <div className="event">
          <div className="event-date">
            <strong>30</strong>
            <span>AUG</span>
          </div>

          <div>
            <p>SUNDAY</p>
            <h2>Acoustic Sunset</h2>
            <span>Live Music · 6PM — 10PM</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Events;