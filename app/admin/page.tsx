import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  if (!supabase) redirect("/login");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: access } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!access || !["admin", "editor"].includes(access.role)) redirect("/login");

  return (
    <main style={{ minHeight: "100vh", background: "#f2f6fb", padding: "48px 20px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <Link href="/" style={{ color: "#0b6fc0", textDecoration: "none", fontWeight: 700 }}>← Ver portal público</Link>
        <p style={{ color: "#0b6fc0", fontSize: 12, fontWeight: 800, letterSpacing: 1.5, marginTop: 32 }}>SECRETARIA DE ESPORTES · PAUDALHO</p>
        <h1 style={{ color: "#0a2456", fontSize: 34, marginBottom: 8 }}>Painel administrativo</h1>
        <p style={{ color: "#52627a", lineHeight: 1.6 }}>Acesso autorizado. Esta é a área reservada para a equipe da Secretaria.</p>
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16, marginTop: 30 }}>
          {[
            ["Notícias", "Cadastrar e organizar publicações"],
            ["Eventos", "Atualizar o calendário esportivo"],
            ["Projetos", "Gerenciar projetos e modalidades"],
            ["Competições", "Divulgar campeonatos e resultados"],
            ["Mídias", "Organizar fotos e materiais"],
          ].map(([title, description]) => (
            <article key={title} style={{ background: "#fff", borderRadius: 16, padding: 22, boxShadow: "0 8px 28px rgba(10,36,86,.07)" }}>
              <h2 style={{ color: "#0a2456", margin: "0 0 8px", fontSize: 20 }}>{title}</h2>
              <p style={{ color: "#52627a", margin: 0, lineHeight: 1.5 }}>{description}</p>
              <span style={{ display: "inline-block", marginTop: 16, color: "#718096", fontSize: 12 }}>Módulo em preparação</span>
            </article>
          ))}
        </section>
        <p style={{ color: "#718096", fontSize: 13, marginTop: 30 }}>Perfil: {access.role === "admin" ? "Administrador" : "Editor"}</p>
      </div>
    </main>
  );
}
