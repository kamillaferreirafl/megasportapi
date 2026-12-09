
import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';

// ========================================
// CONFIGURAÇÃO DO SERVIDOR
// ========================================

const app = express();
const PORT = 3000;

app.use(cors({
  origin: 'http://localhost:4200'
}));

app.use(express.json());

// ========================================
// MODELO DOS PRODUTOS
// ========================================

interface Produto {
  id: string;
  nome: string;
  preco: number;
  categoria?: string;
  imagem?: string;
  descricao?: string;
  cores?: string[];
  tamanhos?: string[];
  capacidades?: string[];
}

// ========================================
// PRODUTOS INICIAIS
// ========================================

const produtos: Produto[] = [
  {
    id: '1',
    nome: 'Tênis de Corrida Pro Runner',
    preco: 399.90,
    categoria: 'CALÇADOS',
    cores: ['Preto', 'Branco', 'Azul'],
    tamanhos: ['38', '39', '40', '41', '42']
  },
  {
    id: '2',
    nome: 'Camiseta Dry-Fit Performance',
    preco: 89.90,
    categoria: 'VESTUÁRIO',
    cores: ['Preto', 'Branco'],
    tamanhos: ['P', 'M', 'G', 'GG']
  }
];

// ========================================
// ROTA INICIAL
// ========================================

app.get('/', (_req, res) => {
  res.json({
    mensagem: 'API MegaSport funcionando!',
    status: 'online'
  });
});

// ========================================
// LISTAR PRODUTOS
// ========================================

app.get('/produtos', (_req, res) => {
  res.json(produtos);
});

// ========================================
// BUSCAR PRODUTO POR ID
// ========================================

app.get('/produtos/:id', (req, res) => {

  const produto = produtos.find(
    p => p.id === req.params.id
  );

  if (!produto) {
    res.status(404).json({
      mensagem: 'Produto não encontrado.'
    });
    return;
  }

  res.json(produto);
});

// ========================================
// CADASTRAR PRODUTO
// ========================================

app.post('/produtos', (req, res) => {

  const {
    nome,
    preco,
    categoria,
    imagem,
    descricao,
    cores,
    tamanhos,
    capacidades
  } = req.body;

  if (
    typeof nome !== 'string' ||
    !nome.trim() ||
    typeof preco !== 'number' ||
    !Number.isFinite(preco) ||
    preco < 0
  ) {
    res.status(400).json({
      mensagem: 'Nome e preço válido são obrigatórios.'
    });
    return;
  }

  const novoProduto: Produto = {
    id: randomUUID(),
    nome: nome.trim(),
    preco,
    categoria,
    imagem,
    descricao,
    cores,
    tamanhos,
    capacidades
  };

  produtos.push(novoProduto);

  res.status(201).json({
    mensagem: 'Produto cadastrado com sucesso!',
    produto: novoProduto
  });
});

// ========================================
// ATUALIZAR PRODUTO
// ========================================

app.put('/produtos/:id', (req, res) => {

  const index = produtos.findIndex(
    p => p.id === req.params.id
  );

  if (index === -1) {
    res.status(404).json({
      mensagem: 'Produto não encontrado.'
    });
    return;
  }

  const {
    nome,
    preco,
    categoria,
    imagem,
    descricao,
    cores,
    tamanhos,
    capacidades
  } = req.body;

  if (
    typeof nome !== 'string' ||
    !nome.trim() ||
    typeof preco !== 'number' ||
    !Number.isFinite(preco) ||
    preco < 0
  ) {
    res.status(400).json({
      mensagem: 'Nome e preço válido são obrigatórios.'
    });
    return;
  }

  const produtoAtualizado: Produto = {
    id: produtos[index].id,
    nome: nome.trim(),
    preco,
    categoria,
    imagem,
    descricao,
    cores,
    tamanhos,
    capacidades
  };

  produtos[index] = produtoAtualizado;

  res.json({
    mensagem: 'Produto atualizado com sucesso!',
    produto: produtoAtualizado
  });
});

// ========================================
// EXCLUIR PRODUTO
// ========================================

app.delete('/produtos/:id', (req, res) => {

  const index = produtos.findIndex(
    p => p.id === req.params.id
  );

  if (index === -1) {
    res.status(404).json({
      mensagem: 'Produto não encontrado.'
    });
    return;
  }

  const produtoRemovido = produtos.splice(index, 1)[0];

  res.json({
    mensagem: 'Produto excluído com sucesso!',
    produto: produtoRemovido
  });
});

// ========================================
// INICIAR SERVIDOR
// ========================================

app.listen(PORT, () => {
  console.log(
    `🚀 API MegaSport rodando em http://localhost:${PORT}`
  );
});
