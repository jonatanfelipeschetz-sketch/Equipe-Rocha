// Cole aqui os dados do seu projeto Firebase (veja o LEIA-ME.md, passo 3).
// Enquanto apiKey estiver vazio, o site funciona em MODO DEMONSTRAÇÃO (dados só neste aparelho).
window.CFG = {
  firebase: {
    apiKey: "AIzaSyBubtxU3smbMgGkP6bbjZ3Y9bLPympnq1I",            // ex.: "AIzaSy..."
    authDomain: "equipe-rocha.firebaseapp.com",        // ex.: "rocha-frontline.firebaseapp.com"
    projectId: "equipe-rocha",         // ex.: "rocha-frontline"
    appId: "1:482420623690:web:cf60bef8161d2b490f19b3"              // ex.: "1:1234567890:web:abc123"
  },
  // Os dados ficam ligados ao "id". Para renomear uma equipe depois (ex.: "A definir"), troque só o "nome".
  equipes: [
    { id: "frontline", nome: "Front Line" },
    { id: "emet",      nome: "Emet" },
    { id: "zoe",       nome: "Zoe" },
    { id: "adefinir",  nome: "A definir" }   // quando souber o nome, troque aqui
  ],
  // Os ciclos começam em janeiro de 2027.
  inicio: { ano: 2027, mes: 1 },
  // Administrador geral: acesso a tudo (todas as equipes e Relatórios).
  admins: ["jonatan.felipeschetz@gmail.com", "jonatan.felipeschetz@icloud.com"],
  // Líderes: cada e-mail acessa SÓ a equipe indicada, nas abas Lançar e Escala da Célula (sem Relatórios).
  // Atenção: as mesmas regras precisam estar em firestore.rules (é lá que o acesso é realmente protegido).
  lideres: {
    "lucas.spectrys@hotmail.com":  "frontline",
    "thaismoraes2507@gmail.com":   "frontline",
    "arceno.gui@gmail.com":        "emet",
    "amaralpaula221@gmail.com":    "zoe",
    "nathalicarceno@gmail.com":    "adefinir"
  },
  pesos: { fm: 0.3, arena: 0.5, fam: 1 },
  // metas: cel = Célula (média/ciclo), fam = Culto/Família (média/ciclo), pd = PD (total/mês), kg = KG do Amor (total/mês)
  metas: {
    BETA:  { cel: 3,  fam: 3,  pd: 50,  kg: 6 },
    ELITE: { cel: 7,  fam: 7,  pd: 100, kg: 12 },
    SHARK: { cel: 12, fam: 10, pd: 200, kg: 20 }
  }
};
