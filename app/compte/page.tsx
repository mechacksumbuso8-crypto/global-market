
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ComptePage() {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<"inscription" | "connexion">("inscription");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (mode === "inscription") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: nom.trim() },
        },
      });

      if (error) {
        setMessage(error.message);
      } else if (data.session) {
        router.push("/");
        router.refresh();
      } else {
        setMessage("Compte créé ! Vérifie ta boîte e-mail pour confirmer ton adresse.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(error.message);
      } else {
        router.push("/");
        router.refresh();
      }
    }

    setLoading(false);
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: 20,
      background: "#f5f7fb"
    }}>
      <section style={{
        width: "100%",
        maxWidth: 430,
        background: "white",
        padding: 28,
        borderRadius: 16,
        border: "1px solid #e4e9f1"
      }}>
        <a href="/" style={{ color: "#123b70", fontWeight: 800 }}>
          GLOBAL MARKET
        </a>

        <h1 style={{ marginTop: 22, color: "#0a2548" }}>
          {mode === "inscription" ? "Créer un compte" : "Bienvenue !"}
        </h1>

        <p style={{ color: "#687386", marginBottom: 22 }}>
          {mode === "inscription"
            ? "Rejoins notre marketplace internationale."
            : "Connecte-toi à ton compte GLOBAL MARKET."}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "inscription" && (
            <label style={{ display: "block", marginBottom: 15 }}>
              Nom complet
              <input
                required
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                style={fieldStyle}
                placeholder="Ton nom"
              />
            </label>
          )}

          <label style={{ display: "block", marginBottom: 15 }}>
            Adresse e-mail
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={fieldStyle}
              placeholder="exemple@email.com"
            />
          </label>

          <label style={{ display: "block", marginBottom: 18 }}>
            Mot de passe
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={fieldStyle}
              placeholder="8 caractères minimum"
            />
          </label>

          <button
            disabled={loading}
            type="submit"
            style={{
              width: "100%",
              padding: 14,
              border: 0,
              borderRadius: 9,
              background: "#123b70",
              color: "white",
              fontWeight: 700
            }}
          >
            {loading
              ? "Patiente..."
              : mode === "inscription"
                ? "Créer mon compte"
                : "Me connecter"}
          </button>
        </form>

        {message && (
          <p role="status" style={{ marginTop: 16, color: "#123b70" }}>
            {message}
          </p>
        )}

        <p style={{ marginTop: 22, textAlign: "center" }}>
          {mode === "inscription"
            ? "Tu as déjà un compte ?"
            : "Tu n'as pas encore de compte ?"}
          {" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "inscription" ? "connexion" : "inscription");
              setMessage("");
            }}
            style={{
              border: 0,
              background: "none",
              color: "#123b70",
              fontWeight: 700
            }}
          >
            {mode === "inscription" ? "Se connecter" : "S'inscrire"}
          </button>
        </p>
      </section>
    </main>
  );
}

const fieldStyle = {
  display: "block",
  width: "100%",
  padding: 13,
  marginTop: 7,
  border: "1px solid #e4e9f1",
  borderRadius: 8,
  background: "white"
};
