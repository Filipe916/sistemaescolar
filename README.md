# Nexo Escolar

Protótipo do Nexo Escolar, um portal de gestão educacional feito com React e Vite.

## Funcionalidades

- Acesso e cadastro de contas nos perfis de aluno, professor e administrador.
- Painéis e opções de navegação de acordo com o perfil.
- Gestão demonstrativa de alunos, professores, turmas, notas, frequência, atividades e comunicados.
- Central de suporte com perguntas frequentes e busca.
- Layout responsivo para celulares, tablets e computadores.

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/Filipe916/sistemaescolar.git
   ```

2. Abra a pasta do projeto.
3. Instale as dependências e execute a aplicação React:

   ```bash
   npm.cmd install
   npm.cmd run dev
   ```

Para gerar os arquivos de produção:

```bash
npm.cmd run build
```

## Contas de demonstração

Use a senha `demo123` com uma das contas abaixo e selecione o perfil correspondente:

| Perfil | Usuário |
| --- | --- |
| Aluno | `aluno` |
| Professor | `professor` |
| Administrador | `admin` |

Também é possível usar os botões de acesso rápido na tela inicial.

## Variáveis de ambiente

O projeto atual não precisa de variáveis de ambiente para executar. O arquivo `.env` local é ignorado pelo Git; o `.env.example` pode ser usado como referência se novas configurações forem necessárias.

## Supabase

O esquema inicial do banco está em [`supabase/schema.sql`](./supabase/schema.sql). No painel do Supabase, abra **SQL Editor**, crie uma consulta, cole o conteúdo desse arquivo e execute-o. Depois, execute [`supabase/seed.sql`](./supabase/seed.sql) para adicionar registros fictícios de professores, alunos, turmas, atividades, notas, presença e comunicados.

O script cria perfis vinculados ao Supabase Auth, alunos, professores, turmas, matrículas, notas, frequência, atividades e comunicados. As tabelas têm Row Level Security (RLS); novos usuários recebem o perfil `aluno` por padrão. Promova o primeiro administrador somente pelo SQL Editor ou por um serviço confiável, nunca pelo formulário público.

Os registros de exemplo usam e-mails reservados em `.invalid`, não criam contas ou senhas no Supabase Auth e não permitem login. O campo `profile_id` pode ser associado a uma conta real depois. Não há uma tabela separada de funcionários porque o aplicativo ainda não possui esse módulo; administradores são perfis com função `admin`.

Depois que a conta do administrador for criada pelo Supabase Auth, promova-a uma única vez no SQL Editor, substituindo pelo e-mail dessa conta:

```sql
update public.profiles
set role = 'admin'
where email = 'seu-email@exemplo.com';
```

Este SQL prepara o banco, mas o aplicativo React ainda usa `localStorage` e não está conectado ao Supabase. Os dados fictícios do navegador não são migrados automaticamente.

## Armazenamento e segurança

Este projeto é apenas uma demonstração front-end. As contas e os dados ficam no `localStorage` do navegador, não são sincronizados entre dispositivos e podem ser apagados ao limpar os dados do navegador. As senhas de demonstração não são protegidas por um serviço de autenticação.

Não use senhas, informações pessoais ou dados escolares reais. O projeto não substitui um sistema escolar de produção.
