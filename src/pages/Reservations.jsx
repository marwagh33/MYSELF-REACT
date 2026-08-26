function Reservations() {

  const handleReservation = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const guests = form.guests.value;
    const date = form.date.value;
    const time = form.time.value;
    const request = form.request.value;

    const subject = `New Table Reservation - ${name}`;

    const body = `
New Table Reservation

Name: ${name}
Email: ${email}
Phone: ${phone}
Number of Guests: ${guests}
Date: ${date}
Time: ${time}

Special Request:
${request || "None"}
    `;

    window.location.href =
      `mailto:marwagharibsaid@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="page">

      <div className="page-header">
        <p>YOUR NIGHT STARTS HERE</p>
        <h1>Reserve a Table</h1>
      </div>

      <form
        className="reservation-form"
        onSubmit={handleReservation}
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
        />

        <select name="guests" required>
          <option value="">Number of Guests</option>
          <option value="2 Guests">2 Guests</option>
          <option value="3 Guests">3 Guests</option>
          <option value="4 Guests">4 Guests</option>
          <option value="5+ Guests">5+ Guests</option>
        </select>

        <input
          type="date"
          name="date"
          required
        />

        <input
          type="time"
          name="time"
          required
        />

        <textarea
          name="request"
          placeholder="Special request"
        ></textarea>

        <button type="submit">
          Confirm Reservation
        </button>

      </form>

    </main>
  );
}

export default Reservations;