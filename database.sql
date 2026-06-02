CREATE DATABASE IF NOT EXISTS pineapple_co
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pineapple_co;

DROP TABLE IF EXISTS chamados;
DROP TABLE IF EXISTS servidores;
DROP TABLE IF EXISTS equipamentos;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL,
  cargo VARCHAR(80) NOT NULL,
  departamento VARCHAR(80) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_usuarios_email (email),
  CONSTRAINT chk_usuarios_nome CHECK (CHAR_LENGTH(TRIM(nome)) >= 3),
  CONSTRAINT chk_usuarios_email CHECK (email LIKE '%_@_%._%')
);

CREATE TABLE equipamentos (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  tipo VARCHAR(80) NOT NULL,
  ip VARCHAR(45) NOT NULL,
  status ENUM('Ativo', 'Em Manutencao', 'Inativo') NOT NULL DEFAULT 'Ativo',
  PRIMARY KEY (id),
  UNIQUE KEY uk_equipamentos_ip (ip),
  CONSTRAINT chk_equipamentos_nome CHECK (CHAR_LENGTH(TRIM(nome)) >= 2),
  CONSTRAINT chk_equipamentos_tipo CHECK (CHAR_LENGTH(TRIM(tipo)) >= 2)
);

CREATE TABLE servidores (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  funcao VARCHAR(120) NOT NULL,
  sistema_operacional VARCHAR(120) NOT NULL,
  ip VARCHAR(45) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_servidores_ip (ip),
  CONSTRAINT chk_servidores_nome CHECK (CHAR_LENGTH(TRIM(nome)) >= 2),
  CONSTRAINT chk_servidores_funcao CHECK (CHAR_LENGTH(TRIM(funcao)) >= 3)
);

CREATE TABLE chamados (
  id INT NOT NULL AUTO_INCREMENT,
  titulo VARCHAR(120) NOT NULL,
  descricao TEXT NOT NULL,
  status ENUM('Aberto', 'Em Atendimento', 'Resolvido', 'Fechado') NOT NULL DEFAULT 'Aberto',
  data_abertura DATE NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT chk_chamados_titulo CHECK (CHAR_LENGTH(TRIM(titulo)) >= 3),
  CONSTRAINT chk_chamados_descricao CHECK (CHAR_LENGTH(TRIM(descricao)) >= 5)
);

INSERT INTO usuarios (nome, email, cargo, departamento) VALUES
  ('Ana Recursos Humanos', 'ana.rh@pineapple.local', 'Analista de RH', 'Recursos Humanos'),
  ('Bruno Tecnologia', 'bruno.ti@pineapple.local', 'Analista de Infraestrutura', 'Tecnologia da Informacao'),
  ('Carla Administracao', 'carla.adm@pineapple.local', 'Assistente Administrativo', 'Administracao'),
  ('Diego Engenharia', 'diego.eng@pineapple.local', 'Engenheiro de Produto', 'Engenharia'),
  ('Nicole Suporte', 'nicole.suporte@pineapple.local', 'Tecnica de Suporte', 'Tecnologia da Informacao');

INSERT INTO equipamentos (nome, tipo, ip, status) VALUES
  ('Switch Master', 'Switch Core', '192.168.0.2', 'Ativo'),
  ('Cisco ISR 4331', 'Roteador WAN', '192.168.0.1', 'Ativo'),
  ('Servidor ERP', 'Servidor', '192.168.0.10', 'Ativo'),
  ('Servidor Banco de Dados', 'Servidor', '192.168.0.11', 'Ativo'),
  ('Computador RH', 'Estacao de Trabalho', '192.168.10.21', 'Ativo'),
  ('Computador TI', 'Estacao de Trabalho', '192.168.20.31', 'Ativo'),
  ('Switch Administracao Terreo', 'Switch de Acesso', '192.168.10.2', 'Ativo'),
  ('Switch Fabrica de Software Terreo', 'Switch de Acesso', '192.168.30.2', 'Ativo'),
  ('Roteador Filial SP', 'Roteador WAN', '192.168.50.1', 'Ativo');

INSERT INTO servidores (nome, funcao, sistema_operacional, ip) VALUES
  ('Servidor ERP', 'Sistemas internos e gestao corporativa', 'Windows Server 2022', '192.168.0.10'),
  ('Servidor Banco de Dados', 'Armazenamento e gerenciamento de dados', 'Ubuntu Server 24.04 LTS', '192.168.0.11'),
  ('Servidor Web', 'Intranet e sistemas web internos', 'Ubuntu Server 24.04 LTS', '192.168.0.12'),
  ('Servidor Administracao de Rede', 'Monitoramento, autenticacao e controle da rede', 'Windows Server 2022', '192.168.0.13');

INSERT INTO chamados (titulo, descricao, status, data_abertura) VALUES
  ('Validar conectividade da filial SP', 'Verificar comunicacao WAN entre matriz e filial por meio do roteador dedicado.', 'Em Atendimento', '2026-06-01'),
  ('Atualizar inventario de switches', 'Conferir IPs e status dos switches da administracao e fabrica de software.', 'Aberto', '2026-06-02'),
  ('Revisar acesso ao servidor ERP', 'Usuario do financeiro relatou instabilidade no acesso ao ERP interno.', 'Resolvido', '2026-05-29'),
  ('Monitorar servidor de banco de dados', 'Acompanhar uso de recursos do servidor de banco de dados durante horario comercial.', 'Aberto', '2026-06-02');
