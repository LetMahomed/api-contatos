import express from "express";
import { v4 as uuidv4 } from "uuid"; // gerar um numero diferente para cada contato
import { pool } from "./databaseContatos.js"; 
import dotenv from "dotenv";
import contatosRoutes from "./routes/contatos.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Routes
app.use("/contatos", contatosRoutes);

let contatos = []; // criar a lista/database contatos 

// teste
app.get("/", (req, res) => {
  res.send("API Contatos is running 🚀");
});

app.put("/contatos/:contatoId", (req, res) => {
    const { contatoId } = req.params;
    const { nomeCompleto, dataNascimento, email, telefone, endereco } = req.body;
  
    if (!nomeCompleto || !dataNascimento || !email) {
      return res.status(400).json({
        message: "Nome, data de nascimento e e-mail são obrigatórios"
      });
    }
  
    const contatoIndex = contatos.findIndex(c => c.id === contatoId);
  
    if (contatoIndex === -1) {
      return res.status(404).json({ message: "Contato não encontrado" });
    }
  
    contatos[contatoIndex] = {
      id: contatoId,
      nomeCompleto,
      dataNascimento,
      email,
      telefone,
      endereco
    };
  
    res.json(contatos[contatoIndex]);
  });


app.get("/contatos", (req, res) => {
  const lista = [...contatos].sort((a, b) =>
    a.nomeCompleto.localeCompare(b.nomeCompleto)
  );

  const listaComIdade = lista.map((c) => {
    const nascimento = new Date(c.dataNascimento);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    return { ...c, idade };
  });

  res.json(listaComIdade);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
