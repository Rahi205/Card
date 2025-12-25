function UserCard() {
  return (
    <div style={screen}>
      <div
        style={card}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-8px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        <img
          src="/images.jpeg"
          alt="user"
          style={avatar}
        />

        <h2 style={name}>Raiha</h2>
        <p style={role}>Frontend Developer</p>

        <div style={icons}>
          <span title="GitHub">🐱</span>
          <span title="LinkedIn">💼</span>
          <span title="Email">✉️</span>
        </div>

        <p style={bio}>
          Learning React and building modern, creative user interfaces.
        </p>

        <button
          style={btn}
          onMouseEnter={(e) =>
            (e.target.style.background = "#4f46e5")
          }
          onMouseLeave={(e) =>
            (e.target.style.background = "#6366f1")
          }
        >
          View Profile
        </button>
      </div>
    </div>
  );
}

export default UserCard;

/* ---------- STYLES ---------- */

const screen = {
  minHeight: "100vh",
  width: "100vw",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#0f172a,#1e293b)",
};

const card = {
  width: "320px",
  background: "#020617",
  padding: "30px",
  borderRadius: "25px",
  textAlign: "center",
  boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
  transition: "0.3s ease",
};

const avatar = {
  width: "110px",
  height: "110px",
  borderRadius: "50%",
  border: "4px solid #6366f1",
  marginBottom: "15px",
};

const name = {
  color: "#ffffff",
  marginBottom: "5px",
};

const role = {
  color: "#818cf8",
  fontSize: "14px",
  marginBottom: "10px",
};

const icons = {
  display: "flex",
  justifyContent: "center",
  gap: "15px",
  fontSize: "22px",
  marginBottom: "15px",
  cursor: "pointer",
};

const bio = {
  color: "#cbd5f5",
  fontSize: "14px",
  marginBottom: "20px",
};

const btn = {
  padding: "10px 20px",
  borderRadius: "12px",
  border: "none",
  background: "#6366f1",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s",
};
