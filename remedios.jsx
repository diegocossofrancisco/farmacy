import { useState, useEffect, useRef } from "react";

const initialMedicines = [
  { id: 1, name: "Levotiroxina sódica", description: "Hipotireoidismo, tireoide, cansaço excessivo, metabolismo lento, queda de cabelo, ganho de peso", category: "Hormonal" },
  { id: 2, name: "Totacef", description: "Infecção bacteriana, antibiótico, pneumonia, infecção urinária, sinusite bacteriana", category: "Antibiótico" },
  { id: 3, name: "Camomilina C", description: "Cólica intestinal, gases, dor abdominal, espasmo, dor de barriga, enjoo", category: "Gastrointestinal" },
  { id: 4, name: "ProMind", description: "Memória fraca, foco, concentração, raciocínio, cognição, ansiedade leve", category: "Neurológico" },
  { id: 5, name: "Fluconazol", description: "Candidíase, infecção por fungo, coceira vaginal, micose, fungos", category: "Antifúngico" },
  { id: 6, name: "Tiorfan", description: "Diarreia, diarreia aguda, fezes líquidas, gastroenterite", category: "Gastrointestinal" },
  { id: 7, name: "Valerimed", description: "Insônia, ansiedade, estresse, agitação, dificuldade para dormir, nervosismo", category: "Calmante" },
  { id: 8, name: "Acetilcisteína", description: "Tosse com catarro, expectorante, muco, gripe, bronquite, catarro no peito", category: "Respiratório" },
  { id: 9, name: "Aceflor", description: "Infecção bacteriana, antibiótico, amigdalite, faringite, infecção de garganta, otite", category: "Antibiótico" },
  { id: 10, name: "Maxiflox", description: "Infecção bacteriana grave, antibiótico, sinusite, pneumonia, infecção de pele", category: "Antibiótico" },
  { id: 11, name: "Picoprep", description: "Prisão de ventre, constipação, preparo intestinal, intestino preso, laxante", category: "Gastrointestinal" },
  { id: 12, name: "Maleato de bronfeniramina + cloridrato de fenilefrina", description: "Rinite alérgica, coriza, espirros, alergia, nariz entupido, resfriado, descongestionante nasal", category: "Alérgico" },
  { id: 13, name: "Novalgina", description: "Dor forte, febre alta, cólica, dor de cabeça intensa, analgésico, antipirético", category: "Analgésico" },
  { id: 14, name: "Patanol S", description: "Alergia ocular, coceira nos olhos, olho vermelho, conjuntivite alérgica, colírio alérgico", category: "Oftalmológico" },
  { id: 15, name: "Desloratadina", description: "Alergia, rinite alérgica, urticária, coceira, coriza, espirros, antialérgico", category: "Alérgico" },
  { id: 16, name: "Atrovent", description: "Asma, broncoespasmo, falta de ar, chiado no peito, bronquite, DPOC, broncodilatador", category: "Respiratório" },
  { id: 17, name: "Lacrifilm", description: "Olho seco, ardência nos olhos, irritação ocular, olhos secos, colírio lubrificante", category: "Oftalmológico" },
  { id: 18, name: "Tobramicina", description: "Infecção ocular, conjuntivite bacteriana, olho purulento, secreção nos olhos", category: "Oftalmológico" },
  { id: 19, name: "Paracetamol", description: "Febre, dor de cabeça, dor muscular, gripe, resfriado, analgésico, antipirético leve", category: "Analgésico" },
  { id: 20, name: "Dipirona", description: "Febre, dor, dor de cabeça, cólica, dor muscular, analgésico, antipirético", category: "Analgésico" },
  { id: 21, name: "Ibuprofeno", description: "Inflamação, dor, febre, dor muscular, dor articular, anti-inflamatório, sinusite, dor de dente", category: "Anti-inflamatório" },
  { id: 22, name: "Dexason", description: "Inflamação grave, alergia severa, corticoide, edema, reação alérgica forte", category: "Corticoide" },
  { id: 23, name: "Deslorana", description: "Alergia, rinite, urticária, coceira, antialérgico, coriza, espirros alérgicos", category: "Alérgico" },
  { id: 24, name: "Neocopan", description: "Cólica renal, cólica abdominal, espasmo muscular, dor em cólica, antiespasmódico", category: "Analgésico" },
  { id: 25, name: "Água oxigenada", description: "Ferimento, limpeza de ferida, corte, arranhado, antisséptico, desinfecção, cicatrização", category: "Antisséptico" },
  { id: 26, name: "Flutinol", description: "Rinite, coriza, espirros, nariz entupido, descongestionante, alergia nasal, resfriado", category: "Respiratório" },
];

const categoryColors = {
  "Analgésico": "#f97316",
  "Antibiótico": "#3b82f6",
  "Antifúngico": "#8b5cf6",
  "Alérgico": "#06b6d4",
  "Respiratório": "#10b981",
  "Gastrointestinal": "#f59e0b",
  "Hormonal": "#ec4899",
  "Neurológico": "#6366f1",
  "Oftalmológico": "#14b8a6",
  "Calmante": "#84cc16",
  "Corticoide": "#ef4444",
  "Anti-inflamatório": "#f97316",
  "Antisséptico": "#22c55e",
};

const STORAGE_KEY = "remedios-app-data";

export default function App() {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [symptom, setSymptom] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCat, setNewCat] = useState("");
  const [activeTab, setActiveTab] = useState("buscar");
  const [addSuccess, setAddSuccess] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    try {
      const saved = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMedicines(parsed);
      }
    } catch {}
  }, []);

  const saveMedicines = (list) => {
    try { window.localStorage && window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}
    setMedicines(list);
  };

  const handleSearch = () => {
    if (!symptom.trim()) return;
    const query = symptom.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const scored = medicines.map((med) => {
      const desc = (med.description + " " + med.name + " " + med.category)
        .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const words = query.split(/\s+/);
      let score = 0;
      words.forEach(w => { if (w.length > 2 && desc.includes(w)) score++; });
      return { ...med, score };
    }).filter(m => m.score > 0).sort((a, b) => b.score - a.score);
    setResults(scored);
    setSearched(true);
  };

  const handleAdd = () => {
    if (!newName.trim() || !newDesc.trim()) return;
    const newMed = {
      id: Date.now(),
      name: newName.trim(),
      description: newDesc.trim(),
      category: newCat.trim() || "Geral",
    };
    const updated = [...medicines, newMed];
    saveMedicines(updated);
    setNewName(""); setNewDesc(""); setNewCat("");
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 2500);
  };

  const categories = [...new Set(medicines.map(m => m.category))].sort();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e2e8f0",
      padding: "0 0 60px 0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, rgba(99,102,241,0.15) 0%, transparent 100%)",
        borderBottom: "1px solid rgba(99,102,241,0.2)",
        padding: "32px 24px 20px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 36, marginBottom: 6 }}>💊</div>
        <h1 style={{
          margin: 0,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "-0.5px",
          background: "linear-gradient(90deg, #a5b4fc, #e879f9)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>Minha Farmácia</h1>
        <p style={{ margin: "6px 0 0", color: "#94a3b8", fontSize: 13, fontStyle: "italic" }}>
          {medicines.length} remédios cadastrados
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        margin: "20px 16px 0",
        background: "rgba(255,255,255,0.05)",
        borderRadius: 14,
        padding: 4,
        gap: 4,
      }}>
        {[
          { id: "buscar", label: "🔍 Buscar por Sintoma" },
          { id: "lista", label: "📋 Lista Completa" },
          { id: "adicionar", label: "➕ Adicionar" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            flex: 1,
            padding: "10px 4px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            fontSize: 11,
            fontWeight: 600,
            fontFamily: "inherit",
            transition: "all 0.2s",
            background: activeTab === tab.id
              ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
              : "transparent",
            color: activeTab === tab.id ? "#fff" : "#94a3b8",
            boxShadow: activeTab === tab.id ? "0 2px 12px rgba(99,102,241,0.4)" : "none",
          }}>{tab.label}</button>
        ))}
      </div>

      <div style={{ padding: "20px 16px 0" }}>

        {/* BUSCAR TAB */}
        {activeTab === "buscar" && (
          <div>
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 18,
              padding: 20,
              marginBottom: 20,
            }}>
              <p style={{ margin: "0 0 14px", color: "#c4b5fd", fontSize: 13, fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase" }}>
                Qual sintoma você está sentindo?
              </p>
              <div style={{ position: "relative" }}>
                <textarea
                  ref={searchRef}
                  value={symptom}
                  onChange={e => { setSymptom(e.target.value); setSearched(false); }}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSearch(); } }}
                  placeholder="Ex: dor de cabeça, febre, tosse com catarro..."
                  rows={3}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(165,180,252,0.3)",
                    borderRadius: 12,
                    padding: "12px 14px",
                    color: "#e2e8f0",
                    fontSize: 15,
                    fontFamily: "inherit",
                    resize: "none",
                    outline: "none",
                    boxSizing: "border-box",
                    lineHeight: 1.5,
                  }}
                />
              </div>
              <button onClick={handleSearch} style={{
                marginTop: 12,
                width: "100%",
                padding: "13px",
                borderRadius: 12,
                border: "none",
                cursor: "pointer",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "inherit",
                letterSpacing: "0.3px",
                boxShadow: "0 4px 20px rgba(99,102,241,0.5)",
                transition: "opacity 0.2s",
              }}>🔍 Encontrar Remédio</button>
            </div>

            {searched && (
              <div>
                {results.length === 0 ? (
                  <div style={{
                    textAlign: "center",
                    padding: "40px 20px",
                    color: "#64748b",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 16,
                    border: "1px dashed rgba(99,102,241,0.2)",
                  }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>🔎</div>
                    <p style={{ margin: 0, fontSize: 15 }}>Nenhum remédio encontrado para esse sintoma.</p>
                    <p style={{ margin: "8px 0 0", fontSize: 13 }}>Tente palavras como "febre", "tosse", "dor", "alergia"...</p>
                  </div>
                ) : (
                  <div>
                    <p style={{ margin: "0 0 12px", color: "#94a3b8", fontSize: 13 }}>
                      {results.length} remédio{results.length > 1 ? "s" : ""} encontrado{results.length > 1 ? "s" : ""}:
                    </p>
                    {results.map((med, i) => (
                      <MedCard key={med.id} med={med} rank={i + 1} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {!searched && (
              <div style={{
                borderRadius: 16,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(99,102,241,0.12)",
                padding: "18px",
              }}>
                <p style={{ margin: "0 0 12px", color: "#94a3b8", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 600 }}>Sugestões de busca</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["febre", "dor de cabeça", "tosse", "alergia", "diarreia", "olho seco", "ansiedade", "infecção", "dor muscular", "coriza"].map(s => (
                    <button key={s} onClick={() => { setSymptom(s); }} style={{
                      background: "rgba(99,102,241,0.15)",
                      border: "1px solid rgba(99,102,241,0.3)",
                      borderRadius: 20,
                      padding: "6px 14px",
                      color: "#a5b4fc",
                      fontSize: 13,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}>{s}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LISTA TAB */}
        {activeTab === "lista" && (
          <div>
            {categories.map(cat => {
              const meds = medicines.filter(m => m.category === cat);
              const color = categoryColors[cat] || "#94a3b8";
              return (
                <div key={cat} style={{ marginBottom: 20 }}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 10,
                  }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: "1px" }}>{cat}</span>
                    <span style={{ fontSize: 11, color: "#475569" }}>({meds.length})</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {meds.map(med => <MedCard key={med.id} med={med} />)}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ADICIONAR TAB */}
        {activeTab === "adicionar" && (
          <div>
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 18,
              padding: 20,
            }}>
              <p style={{ margin: "0 0 18px", color: "#c4b5fd", fontSize: 13, fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase" }}>
                Novo Remédio
              </p>

              <label style={labelStyle}>Nome do remédio</label>
              <input
                value={newName}
                onChange={e => setNewName(e.target.value)}
                placeholder="Ex: Omeprazol"
                style={inputStyle}
              />

              <label style={{ ...labelStyle, marginTop: 14 }}>Categoria</label>
              <input
                value={newCat}
                onChange={e => setNewCat(e.target.value)}
                placeholder="Ex: Gastrointestinal, Analgésico..."
                style={inputStyle}
              />

              <label style={{ ...labelStyle, marginTop: 14 }}>Para que serve / Sintomas que trata</label>
              <textarea
                value={newDesc}
                onChange={e => setNewDesc(e.target.value)}
                placeholder="Ex: azia, queimação, refluxo, gastrite, estômago, úlcera"
                rows={4}
                style={{ ...inputStyle, resize: "none", lineHeight: 1.5 }}
              />
              <p style={{ margin: "6px 0 0", color: "#475569", fontSize: 12, fontStyle: "italic" }}>
                💡 Separe os sintomas por vírgula para facilitar a busca
              </p>

              <button onClick={handleAdd} disabled={!newName.trim() || !newDesc.trim()} style={{
                marginTop: 18,
                width: "100%",
                padding: "13px",
                borderRadius: 12,
                border: "none",
                cursor: newName.trim() && newDesc.trim() ? "pointer" : "not-allowed",
                background: newName.trim() && newDesc.trim()
                  ? "linear-gradient(135deg, #10b981, #059669)"
                  : "rgba(255,255,255,0.07)",
                color: newName.trim() && newDesc.trim() ? "#fff" : "#475569",
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "inherit",
                boxShadow: newName.trim() && newDesc.trim() ? "0 4px 20px rgba(16,185,129,0.4)" : "none",
                transition: "all 0.2s",
              }}>
                ➕ Adicionar à Farmácia
              </button>

              {addSuccess && (
                <div style={{
                  marginTop: 12,
                  padding: "12px",
                  borderRadius: 10,
                  background: "rgba(16,185,129,0.15)",
                  border: "1px solid rgba(16,185,129,0.4)",
                  textAlign: "center",
                  color: "#6ee7b7",
                  fontSize: 14,
                  fontWeight: 600,
                }}>
                  ✅ Remédio adicionado com sucesso!
                </div>
              )}
            </div>

            <div style={{
              marginTop: 16,
              background: "rgba(255,255,255,0.03)",
              borderRadius: 14,
              padding: "14px 16px",
              border: "1px solid rgba(99,102,241,0.1)",
            }}>
              <p style={{ margin: "0 0 10px", color: "#94a3b8", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 600 }}>
                Categorias disponíveis
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {Object.keys(categoryColors).map(cat => (
                  <button key={cat} onClick={() => setNewCat(cat)} style={{
                    background: `${categoryColors[cat]}20`,
                    border: `1px solid ${categoryColors[cat]}50`,
                    borderRadius: 20,
                    padding: "5px 12px",
                    color: categoryColors[cat],
                    fontSize: 12,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}>{cat}</button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MedCard({ med, rank }) {
  const [open, setOpen] = useState(false);
  const color = categoryColors[med.category] || "#94a3b8";

  return (
    <div onClick={() => setOpen(!open)} style={{
      background: rank === 1
        ? "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))"
        : "rgba(255,255,255,0.04)",
      border: rank === 1
        ? "1px solid rgba(99,102,241,0.5)"
        : "1px solid rgba(255,255,255,0.07)",
      borderRadius: 14,
      padding: "14px 16px",
      cursor: "pointer",
      transition: "all 0.2s",
      position: "relative",
      overflow: "hidden",
    }}>
      {rank === 1 && (
        <div style={{
          position: "absolute",
          top: 0, right: 0,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          padding: "3px 10px",
          borderBottomLeftRadius: 10,
          fontSize: 10,
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "0.5px",
        }}>✦ MAIS INDICADO</div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1, paddingRight: 8 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: rank === 1 ? "#a5b4fc" : "#e2e8f0", lineHeight: 1.3 }}>
            {med.name}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 5 }}>
            <span style={{
              background: `${color}20`,
              border: `1px solid ${color}40`,
              color: color,
              borderRadius: 20,
              padding: "2px 9px",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.5px",
            }}>{med.category}</span>
          </div>
        </div>
        <div style={{ color: "#4b5563", fontSize: 16, flexShrink: 0, marginTop: 2 }}>
          {open ? "▲" : "▼"}
        </div>
      </div>
      {open && (
        <div style={{
          marginTop: 12,
          paddingTop: 12,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          color: "#94a3b8",
          fontSize: 13,
          lineHeight: 1.6,
        }}>
          <span style={{ color: "#64748b", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.5px" }}>Indicado para: </span>
          {med.description}
        </div>
      )}
    </div>
  );
}

const labelStyle = {
  display: "block",
  color: "#94a3b8",
  fontSize: 12,
  fontWeight: 600,
  marginBottom: 6,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const inputStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(165,180,252,0.25)",
  borderRadius: 12,
  padding: "12px 14px",
  color: "#e2e8f0",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box",
};
