#  Sistema de Agendamento de Consultas  
**Cliente Fictício:** Clínica Saúde & Bem-estar  

##  Etapa: Análise e Planejamento

###  Objetivo do Projeto
Desenvolver um **sistema de agendamento de consultas médicas** para substituir o atual controle manual em caderno, eliminando rasuras, erros e dificuldades no reagendamento.

O sistema deve permitir que a recepcionista gerencie a agenda de todos os médicos, e que cada médico tenha acesso apenas à sua própria agenda.

---

##  Público-Alvo

| Perfil | Descrição | Permissões |
|--------|------------|-------------|
| **Recepcionista (Gestor)** | Responsável por gerenciar os atendimentos e as agendas. | - CRUD de Pacientes <br> - CRUD de Médicos <br> - Criar/Remarcar/Cancelar Consultas |
| **Médico** | Usuário que realiza consultas. | - Visualizar sua própria agenda diária e semanal |

---

##  Escopo do Projeto (MVP)

###  Requisitos Funcionais
1. **CRUD de Pacientes**  
   - Campos: nome, telefone.
2. **CRUD de Médicos**  
   - Campos: nome, especialidade.
3. **Agendamento de Consultas**  
   - Associar: paciente + médico + data + hora.
   - Impedir agendamento em horários já ocupados para o mesmo médico.
4. **Controle de Status da Consulta** *(Diferencial/Bônus)*  
   - Status: *Agendada*, *Confirmada*, *Realizada*, *Cancelada*.

###  Requisitos Não Funcionais
- Interface intuitiva e responsiva.  
- Banco de dados relacional (ex: MySQL ou PostgreSQL).  
- Validação de dados obrigatórios e conflitos de horário.  
- Registro de ações (log) para rastreabilidade.

---

##  Escopo Detalhado e Análise de Risco

| ID | Item | Descrição | Risco | Mitigação |
|----|------|------------|--------|-----------|
| RF01 | CRUD Pacientes | Gerenciar cadastro de pacientes | Baixo | Testar validações de campos obrigatórios |
| RF02 | CRUD Médicos | Gerenciar cadastro de médicos e especialidades | Baixo | Garantir integridade referencial no BD |
| RF03 | Agendamento | Criar/editar consultas evitando conflitos | Alto | Implementar verificação de horários duplicados |
| RF04 | Status da Consulta | Atualizar estado conforme andamento | Médio | Padronizar fluxo de status e permitir auditoria |
| RNF01 | Usabilidade | Interface simples e funcional | Médio | Testes de usabilidade com usuários finais |

---

##  Análise do Problema

**Situação atual:**  
- A agenda é mantida manualmente em um caderno.  
- Há risco de perda de informações, erros e duplicidade de horários.  

**Solução proposta:**  
- Sistema informatizado centralizado com autenticação e controle de acesso.  
- Garantia de integridade dos agendamentos.  
- Acesso restrito e filtrado conforme o perfil do usuário.  

---

##  Diagramas

###  Diagrama de Casos de Uso
**Atores:** Recepcionista, Médico  

**Casos principais:**
- Cadastrar/editar/excluir pacientes  
- Cadastrar/editar/excluir médicos  
- Agendar consulta  
- Remarcar ou cancelar consulta  
- Visualizar agenda  

---

###  Diagrama de Classes
**Principais classes:**
- `Paciente` (id, nome, telefone)
- `Medico` (id, nome, especialidade)
- `Consulta` (id, paciente_id, medico_id, data, hora, status)

**Relacionamentos:**
- Um **Médico** tem várias **Consultas**  
- Um **Paciente** pode ter várias **Consultas**

---

###  Diagrama de Fluxo (Processo de Agendamento)
1. Recepcionista acessa o sistema  
2. Seleciona o médico e data desejada  
3. Sistema exibe horários disponíveis  
4. Recepcionista seleciona paciente e confirma o agendamento  
5. Sistema grava o registro e bloqueia o horário  

---

##  Entregáveis da Etapa
- Documento de Análise e Planejamento  
- Diagramas UML (Casos de Uso, Classes e Fluxo)  
- Definição de Escopo Detalhado e Análise de Riscos  
- Protótipo inicial (opcional)

---

##  Próximos Passos
1. Criação do protótipo de interface.  
2. Modelagem do banco de dados.  
3. Início da implementação do backend.  
4. Testes de integração e validação de regras de negócio.