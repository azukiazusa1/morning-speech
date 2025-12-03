// Satori Playground用のOGP画像テンプレート
// https://og-playground.vercel.app/ にこのコードを貼り付けて使用してください

<div
  style={{
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
    backgroundImage:
      "linear-gradient(-45deg, #0d5c00, #22c55e, #84cc16, #bef264, #6ee7b7)",
    backgroundSize: "400% 400%",
    position: "relative",
  }}
>
  {/* Dark overlay */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
    }}
  />

  {/* Content */}
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10,
      padding: "80px",
    }}
  >
    {/* Title */}
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        fontSize: 120,
        fontWeight: 900,
        color: "#f9fafb",
        textAlign: "center",
        marginBottom: "40px",
        textShadow: "0 0 40px rgba(255, 255, 255, 0.8)",
        lineHeight: 1.2,
      }}
    >
      <div>ランニング</div>
      <div>ジャーニー</div>
    </div>

    {/* Subtitle */}
    <div
      style={{
        fontSize: 48,
        color: "#f9fafb",
        textAlign: "center",
        fontWeight: 300,
        letterSpacing: "0.1em",
      }}
    >
      2025年、新しい挑戦の物語
    </div>

    {/* Stats */}
    <div
      style={{
        display: "flex",
        gap: "60px",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "rgba(34, 197, 94, 0.2)",
          padding: "30px 50px",
          borderRadius: "24px",
          border: "2px solid #22c55e",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#84cc16",
          }}
        >
          5km
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#f9fafb",
            marginTop: "8px",
          }}
        >
          スタート
        </div>
      </div>

      <div
        style={{
          fontSize: 80,
          color: "#84cc16",
          display: "flex",
          alignItems: "center",
        }}
      >
        →
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "rgba(132, 204, 22, 0.3)",
          padding: "30px 50px",
          borderRadius: "24px",
          border: "2px solid #84cc16",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#bef264",
          }}
        >
          18km
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#f9fafb",
            marginTop: "8px",
          }}
        >
          現在
        </div>
      </div>
    </div>

    {/* Running emoji */}
    <div
      style={{
        fontSize: 80,
        marginTop: "60px",
      }}
    >
      🏃‍♂️
    </div>
  </div>
</div>;
