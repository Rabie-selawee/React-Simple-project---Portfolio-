import "./App.css";

export default function Contact() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Contact Page</h1>

      <form action="#" method="post" autoComplete="off" className="p-4 border rounded shadow-sm bg-light">
        
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="off"
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="off"
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message:</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            className="form-control"
            autoComplete="off"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-100">Send</button>
      </form>
    </div>
  );
}
