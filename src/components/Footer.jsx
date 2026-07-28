export default function Footer() {

    return (
        <footer id="contact" style={{ padding: "3rem 2rem 0" }}>
            {/* Bottom bar */}
            <div
                style={{
                    borderTop: "0.5px solid #e5e5e5",
                    padding: "1.25rem 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <span style={{ fontSize: 12, color: "#aaa" }}>
                    © 2026 Shekhawat Inc.
                </span>
                <div style={{ display: "flex", gap: 26 }}>
      <a href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
      <a href="https://www.instagram.com/"><i class="fab fa-instagram"></i></a>
      <a href="https://www.snapchat.com/"><i class="fab fa-snapchat"></i></a>
      <a href="https://www.google.com/"><i class="fab fa-google"></i></a>
      <a href="https://www.youtube.com/"><i class="fab fa-youtube"></i></a>
   

                </div>
            </div>
        </footer>
    );
}
