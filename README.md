# MEDGRUPO — Gestão de Escolas Municipais

Aplicativo React Native para gerenciamento de escolas públicas e suas turmas.

---

## Versões

| Tecnologia | Versão |
|---|---|
| Node.js | >= 20.x |
| Expo | 55.0.5 |
| React | 19.2.4 |
| React Native | 0.83.2 |
| TypeScript | 5.9.2 |
| Expo Router | 55.0.4 |
| Gluestack UI | 1.1.73 |
| Zustand | 5.0.11 |
| MirageJS | 0.1.48 |
| AsyncStorage | 3.0.1 |
| Jest | 30.2.0 |

---

## Pré-requisitos

- Node.js >= 20.x
- npm >= 10.x
- Expo Go instalado no dispositivo **ou** emulador Android/iOS configurado

---

## Instalação

```bash
git clone <url-do-repo>
cd MEDGRUPO
npm install --legacy-peer-deps
```

---

## Executando o projeto

```bash
# Iniciar o servidor Expo (modo interativo)
npx expo start

# Abrir diretamente no Android
npx expo run:android
# ou
npm run android

# Abrir diretamente no iOS
npx expo run:ios
# ou
npm run ios

# Abrir na web
npm run web
```

> Com o servidor iniciado via `npx expo start`, pressione **`a`** para abrir no Android ou **`i`** para iOS.

---

## Mock de back-end (MirageJS)

O servidor mock é **iniciado automaticamente** junto com o app (desde que `NODE_ENV !== "test"`). Nenhum comando adicional é necessário.

Ele intercepta todas as chamadas HTTP e simula a API REST:

| Endpoint | Método | Descrição |
|---|---|---|
| `/api/schools` | GET | Lista todas as escolas |
| `/api/schools` | POST | Cria uma nova escola |
| `/api/schools/:id` | PATCH | Atualiza uma escola |
| `/api/schools/:id` | DELETE | Remove escola e suas turmas |
| `/api/schools/:schoolId/classes` | GET | Lista turmas de uma escola |
| `/api/classes` | POST | Cria uma turma |
| `/api/classes/:id` | PATCH | Atualiza uma turma |
| `/api/classes/:id` | DELETE | Remove uma turma |

**Seeds:** 3 escolas e 4 turmas são criadas automaticamente na primeira execução. Os dados persistem entre sessões via `AsyncStorage`.

---

## Persistência offline

Todos os dados são armazenados em cache via `AsyncStorage` após cada operação. Ao reabrir o app sem conexão, os dados do cache são exibidos automaticamente.

---

## Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm start` | Inicia o servidor Expo |
| `npm run android` | Abre no Android |
| `npm run ios` | Abre no iOS |
| `npm run web` | Abre na web |
| `npm test` | Executa todos os testes |
| `npm run test:watch` | Executa testes em modo watch |
| `npm run lint` | Analisa o código com ESLint |
| `npm run lint:fix` | Corrige problemas de lint automaticamente |
| `npm run format` | Formata o código com Prettier |

---

## Testes

```bash
# Rodar todos os testes
npm test

# Rodar em modo watch
npm run test:watch

# Rodar com coverage
npm test -- --coverage

# Rodar arquivo específico
npm test -- SchoolCard
```

Cobertura de testes:

```
tests/
  components/     SchoolCard, SchoolForm, ClassCard, ClassForm, SearchBar, ConfirmDialog
  hooks/          useSchools, useClasses
  store/          schoolStore, classStore
  repositories/   SchoolRepository, ClassRepository
  context/        SearchContext
```

---

## Arquitetura

### Atomic Design

```
src/components/
  atoms/       # AppButton, AppInput, AppBadge, LoadingSpinner
  molecules/   # SchoolCard, ClassCard, SearchBar, EmptyState, ConfirmDialog
  organisms/   # SchoolForm, ClassForm
```

### Gerenciamento de estado

```
Zustand                        Context API
├── schoolStore.ts             ├── SearchContext.tsx  (query de busca)
└── classStore.ts              └── ThemeContext.tsx   (tema)
```

### Repository Pattern

```
src/repositories/
  ISchoolRepository.ts    # Interface
  SchoolRepository.ts     # Implementação com fallback offline
  IClassRepository.ts
  ClassRepository.ts
```

### Estrutura de telas (Expo Router)

```
app/
  _layout.tsx
  index.tsx                              # Lista de escolas
  school/
    new.tsx                              # Criar escola
    [id]/
      index.tsx                          # Detalhe da escola + turmas
      edit.tsx                           # Editar escola
      class/
        new.tsx                          # Criar turma
        [classId]/
          edit.tsx                       # Editar turma
```

---

## Tipos principais

```typescript
interface School {
  id: string;
  name: string;
  address: string;
  classCount: number;
}

interface SchoolClass {
  id: string;
  schoolId: string;
  name: string;
  shift: Shift;    // "morning" | "afternoon" | "night"
  year: number;
}
```
