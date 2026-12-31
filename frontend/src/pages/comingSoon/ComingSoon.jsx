import { useNavigate } from "react-router-dom";

const ComingSoon = ({ title }) => {
  const navigate = useNavigate();
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "140px 24px 80px",
        background: "#fff",
        color: "#1a1a2e",
      }}
    >
      <h1 style={{ fontSize: "2.2rem", marginBottom: 12 }}>{title}</h1>
      <p style={{ maxWidth: 520, marginBottom: 24 }}>
        This page is coming soon. In the meantime, get in touch and we will be happy to talk.
      </p>
      <button
        onClick={() => navigate("/contact")}
        style={{ padding: "10px 24px", borderRadius: 8, border: 0, background: "#1a1a2e", color: "#fff", cursor: "pointer" }}
      >
        Contact Us
      </button>
    </section>
  );
};

export default ComingSoon;
