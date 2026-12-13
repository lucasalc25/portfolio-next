# DeskOps

Demonstração de atendimento de TI integrada ao portfólio em `/support-desk`.
Use Node.js 22.13 ou superior (recomendado: Node.js 24).

- **Interface:** fila com busca, filtros, prazos simulados, histórico, status e notas.
- **API:** `GET /api/support-desk?q=vpn&priority=Alta` valida os parâmetros e consulta SQLite com parâmetros vinculados.
- **Dados:** o SQLite em memória guarda apenas a base fictícia de cada consulta. As alterações do visitante são locais ao navegador, podem ser reiniciadas e nunca são compartilhadas. Não há contas, banco externo ou segredos para configurar.
- **Arquitetura:** interface em `src/app/support-desk`, consulta e modelos em `src/lib/support-desk`.
