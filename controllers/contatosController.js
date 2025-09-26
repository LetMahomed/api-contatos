import { pool } from "../databaseContatos.js";
import { v4 as uuidv4 } from "uuid"; // gerar unico numero id 

// GET /contatos
export const getContatos = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM contatos ORDER BY nome_completo ASC");

    const listaComIdade = rows.map((c) => { // saber idade 
      const nascimento = new Date(c.data_nascimento);
      const hoje = new Date();
      let idade = hoje.getFullYear() - nascimento.getFullYear();
      const mes = hoje.getMonth() - nascimento.getMonth();
      if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) idade--;
      return { ...c, idade };
    });

    res.json(listaComIdade); 
  } catch (err) { 
    console.error(err); //  erro 
    res.status(500).json({ message: "Erro ao listar contatos" });
  }
};

// POST /contatos
export const createContato = async (req, res) => {
  const { nomeCompleto, dataNascimento, email, telefone, endereco } = req.body;
  if (!nomeCompleto || !dataNascimento || !email)
    return res.status(400).json({ message: "Nome, data de nascimento e e-mail são obrigatórios" });

  const id = uuidv4(); // gerar unico numero id
  try {
    await pool.execute(
      "INSERT INTO contatos (id, nome_completo, data_nascimento, email, telefone, endereco) VALUES (?, ?, ?, ?, ?, ?)",
      [id, nomeCompleto, dataNascimento, email, telefone, endereco]
    );
    res.status(201).json({ id, nomeCompleto, dataNascimento, email, telefone, endereco });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao criar contato" });
  }
};

// PUT /contatos/:contatoId
export const updateContato = async (req, res) => {
  const { contatoId } = req.params;
  const { nomeCompleto, dataNascimento, email, telefone, endereco } = req.body;

  if (!nomeCompleto || !dataNascimento || !email)
    return res.status(400).json({ message: "Nome, data de nascimento e e-mail são obrigatórios" });

  try {
    const [result] = await pool.execute(
      "UPDATE contatos SET nome_completo=?, data_nascimento=?, email=?, telefone=?, endereco=? WHERE id=?",
      [nomeCompleto, dataNascimento, email, telefone, endereco, contatoId]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Contato não encontrado" });

    res.json({ id: contatoId, nomeCompleto, dataNascimento, email, telefone, endereco });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao atualizar contato" });
  }
};

// DELETE /contatos/:contatoId
export const deleteContato = async (req, res) => {
  const { contatoId } = req.params;

  try {
    const [result] = await pool.execute("DELETE FROM contatos WHERE id=?", [contatoId]);

    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Contato não encontrado" });

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao excluir contato" });
  }
};
