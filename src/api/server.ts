import { createServer, Model, Factory, Response } from "miragejs";
import { School, SchoolClass, Shift } from "../types";

function iso() {
  return new Date().toISOString();
}

const DB_KEY = "@medgrupo:miragedb";

function saveDB(server: ReturnType<typeof createServer>) {
  try {
    const dump = server.db.dump() as unknown as { schools?: object[]; schoolClasses?: object[] };
    globalThis.localStorage?.setItem(
      DB_KEY,
      JSON.stringify({
        schools: dump.schools ?? [],
        schoolClasses: dump.schoolClasses ?? [],
      }),
    );
    // eslint-disable-next-line no-empty
  } catch {}
}

function loadDB(): { schools: object[]; schoolClasses: object[] } | null {
  try {
    const raw = globalThis.localStorage?.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function makeServer({ environment = "development" } = {}) {
  let server: ReturnType<typeof createServer>;

  server = createServer({
    environment,

    models: {
      school: Model.extend<Partial<School>>({}),
      schoolClass: Model.extend<Partial<SchoolClass>>({}),
    },

    factories: {
      school: Factory.extend<Partial<School>>({
        name(i) {
          const names = [
            "E.M. Santos Dumont",
            "E.M. Monteiro Lobato",
            "E.M. Rui Barbosa",
            "E.M. Tiradentes",
            "E.M. João XXIII",
          ];
          return names[i % names.length];
        },
        address(i) {
          return `Rua das Flores, ${100 + i * 10} - Centro`;
        },
        createdAt: () => iso(),
        updatedAt: () => iso(),
      }),

      schoolClass: Factory.extend<Partial<SchoolClass>>({
        name(i) {
          const series = ["1º Ano A", "2º Ano B", "3º Ano A", "4º Ano B", "5º Ano A"];
          return series[i % series.length];
        },
        shift: Shift.Morning,
        year: () => new Date().getFullYear(),
        createdAt: () => iso(),
        updatedAt: () => iso(),
      }),
    },

    seeds(server) {
      const saved = loadDB();
      if (saved) {
        server.db.loadData({
          schools: saved.schools,
          schoolClasses: saved.schoolClasses,
        });
        return;
      }

      const s1 = server.create("school", {
        name: "E.M. Santos Dumont",
        address: "Av. Principal, 100",
      });

      const s2 = server.create("school", {
        name: "E.M. Monteiro Lobato",
        address: "Rua das Acácias, 200",
      });

      const s3 = server.create("school", {
        name: "E.M. Rui Barbosa",
        address: "Rua XV de Novembro, 300",
      });

      server.create("schoolClass", {
        name: "1º Ano A",
        shift: Shift.Morning,
        year: 2026,
        schoolId: s1.id,
      });

      server.create("schoolClass", {
        name: "2º Ano B",
        shift: Shift.Afternoon,
        year: 2026,
        schoolId: s1.id,
      });

      server.create("schoolClass", {
        name: "3º Ano A",
        shift: Shift.Morning,
        year: 2026,
        schoolId: s2.id,
      });

      server.create("schoolClass", {
        name: "1º Ano B",
        shift: Shift.Night,
        year: 2026,
        schoolId: s3.id,
      });
    },

    routes() {
      this.namespace = "api";
      this.timing = 300;

      this.get("/schools", (schema) => {
        return schema.all("school").models.map((s) => ({
          ...s.attrs,
          classCount: schema.where("schoolClass", { schoolId: s.id }).models.length,
        }));
      });

      this.post("/schools", (schema, request) => {
        const attrs = JSON.parse(request.requestBody) as Partial<School>;
        const school = schema.create("school", {
          ...attrs,
          createdAt: iso(),
          updatedAt: iso(),
        });
        saveDB(server);
        return { ...school.attrs, classCount: 0 };
      });

      this.get("/schools/:id", (schema, request) => {
        const school = schema.find("school", request.params.id);
        if (!school) {
          return new Response(404, {}, { error: "Escola não encontrada" });
        }
        return school.attrs;
      });

      this.patch("/schools/:id", (schema, request) => {
        const attrs = JSON.parse(request.requestBody) as Partial<School>;
        const school = schema.find("school", request.params.id);
        if (!school) {
          return new Response(404, {}, { error: "Escola não encontrada" });
        }
        school.update({ ...attrs, updatedAt: iso() });
        saveDB(server);
        return school.attrs;
      });

      this.delete("/schools/:id", (schema, request) => {
        const school = schema.find("school", request.params.id);
        if (!school) {
          return new Response(404, {}, { error: "Escola não encontrada" });
        }
        schema
          .where("schoolClass", { schoolId: request.params.id })
          .models.forEach((c) => c.destroy());
        school.destroy();
        saveDB(server);
        return { success: true };
      });

      this.get("/schools/:schoolId/classes", (schema, request) => {
        return schema
          .where("schoolClass", { schoolId: request.params.schoolId })
          .models.map((c) => c.attrs);
      });

      this.post("/classes", (schema, request) => {
        const attrs = JSON.parse(request.requestBody) as Partial<SchoolClass>;
        const cls = schema.create("schoolClass", {
          ...attrs,
          createdAt: iso(),
          updatedAt: iso(),
        });
        saveDB(server);
        return cls.attrs;
      });

      this.get("/classes/:id", (schema, request) => {
        const cls = schema.find("schoolClass", request.params.id);
        if (!cls) {
          return new Response(404, {}, { error: "Turma não encontrada" });
        }
        return cls.attrs;
      });

      this.patch("/classes/:id", (schema, request) => {
        const attrs = JSON.parse(request.requestBody) as Partial<SchoolClass>;
        const cls = schema.find("schoolClass", request.params.id);
        if (!cls) {
          return new Response(404, {}, { error: "Turma não encontrada" });
        }
        cls.update({ ...attrs, updatedAt: iso() });
        saveDB(server);
        return cls.attrs;
      });

      this.delete("/classes/:id", (schema, request) => {
        const cls = schema.find("schoolClass", request.params.id);
        if (!cls) {
          return new Response(404, {}, { error: "Turma não encontrada" });
        }
        cls.destroy();
        saveDB(server);
        return { success: true };
      });
    },
  });

  return server;
}
