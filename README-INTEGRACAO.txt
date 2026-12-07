LP LAVA CAR EXPRESS — pacote com painel inicial e integração Supabase

1) Instale as dependências: npm install
2) Crie .env.local copiando .env.example
3) Preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY com os dados do projeto correto.
4) Execute npm run dev para testar localmente.
5) Na Vercel, configure as mesmas duas variáveis em Settings > Environment Variables e faça novo Deploy.

IMPORTANTE:
- A chave publishable/anon pode ser usada no frontend; NUNCA coloque service_role no navegador.
- O login usa Supabase Auth (email e senha).
- O usuário só terá acesso administrativo se estiver cadastrado em public.admins, conforme a função/políticas RLS já configuradas no banco.
- O painel inicial lista dados de agendamentos, clientes, veículos, pagamentos, produtos e despesas; as ações de escrita completas para esses módulos ainda precisam ser implementadas.
- O formulário público grava agendamentos na tabela public.appointments.
- A edição de serviços depende das colunas name, description, price_cents, duration_min, active e category. Se a coluna category não existir, remova-a do payload/adicione-a com migration.
- O site apresenta dados de demonstração se não conseguir carregar serviços do banco.
