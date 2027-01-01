export type TipoItem = 'perdido' | 'achado';
export type StatusItem = 'aberto' | 'resolvido';
export type FiltroTipo = 'todos' | TipoItem;

export type Categoria =
  | 'Documentos'
  | 'Eletrônicos'
  | 'Chaves'
  | 'Pets'
  | 'Roupas'
  | 'Outros';

export type Coordenada = {
  latitude: number;
  longitude: number;
};

export type Item = {
  id: string;
  tipo: TipoItem;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  local: string;
  coordenada: Coordenada | null;
  foto: string;
  status: StatusItem;
  criadoEm: string;
  usuarioId: string;
  nomeContato: string;
  whatsapp: string;
};

// Ao publicar, quem cria o id é a API
export type NovoItem = Omit<Item, 'id'>;

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  whatsapp: string;
};