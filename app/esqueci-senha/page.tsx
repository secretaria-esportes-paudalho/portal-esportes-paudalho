"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("paudalhoesporte@gmail.com");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      if (resetError) {
        setError(`O Supabase informou: ${resetError.message}${resetError.status ? ` (código ${resetError.status})` : ""}`);
      } else {
        setMessage("Solicitação aceita pelo Supabase. Confira a caixa de entrada, Spam e Lixo eletrônico. Se não chegar, aguarde alguns minutos antes de tentar novamente.");
      }
    } catch (caught) {
      const detail = caught instanceof Error ? caught.message : "Erro inesperado ao conectar ao serviço.";
      setError(`Falha ao solicitar recuperação: ${detail}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f2f6fb" }}>
      <section style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 18px 55px rgba(10,36,86,.12)" }}>
        <Link href="/login" style={{ color: "#0b6fc0", textDecoration: "none", fontWeight: 700 }}>← Voltar ao login</Link>
        <h1 style={{ color: "#0a2456", fontSize: 28, marginTop: 28 }}>Recuperar senha</h1>
        <p style={{ color: "#52627a", lineHeight: 1.6 }}>Informe o e-mail cadastrado para receber um link seguro e criar uma nova senha.</p>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
          <label style={{ color: "#24344d", fontWeight: 700, fontSize: 14 }}>E-mail
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: 13, border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 16 }} />
          </label>
          {message ? <p role="status" style={{ color: "#067647", background: "#ecfdf3", padding: 12, borderRadius: 8 }}>{message}</p> : null}
          {error ? <p role="alert" style={{ color: "#b42318", background: "#fff1f0", padding: 12, borderRadius: 8, overflowWrap: "anywhere" }}>{error}</p> : null}
          <button type="submit" disabled={loading} style={{ border: 0, borderRadius: 10, padding: 14, background: "#d81e26", color: "#fff", fontWeight: 800, fontSize: 16, cursor: loading ? "wait" : "pointer" }}>
            {loading ? "Enviando..." : "Enviar link de recuperação"}
          </button>
        </form>
      </section>
    </main>
  );
}
