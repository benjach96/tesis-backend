import { success, error } from "../../utils/response";

describe("Response Utilities", () => {
  describe("success()", () => {
    it("debe retornar un objeto con status true, mensaje y data", () => {
      const result = success("Operación exitosa", { id: 1 });
      expect(result).toEqual({
        status: true,
        message: "Operación exitosa",
        data: { id: 1 },
      });
    });

    it("debe retornar data = null si no se pasa segundo argumento", () => {
      const result = success("Sin data");
      expect(result).toEqual({
        status: true,
        message: "Sin data",
        data: null,
      });
    });

    it("debe manejar objeto vacío como data", () => {
      const result = success("Datos vacíos", {});
      expect(result.data).toEqual({});
      expect(result.status).toBe(true);
    });

    it("debe manejar array como data", () => {
      const data = [{ id: 1 }, { id: 2 }];
      const result = success("Lista de items", data);
      expect(result.data).toEqual(data);
      expect(Array.isArray(result.data)).toBe(true);
    });

    it("debe manejar datos complejos anidados", () => {
      const complexData = {
        nested: {
          deep: {
            value: 123,
          },
        },
        array: [1, 2, 3],
      };
      const result = success("Datos complejos", complexData);
      expect(result.data).toEqual(complexData);
      expect(result.data.nested.deep.value).toBe(123);
    });

    it("debe manejar null explícitamente como data", () => {
      const result = success("Con null", null);
      expect(result.data).toBeNull();
    });

    it("debe retornar estructura correcta", () => {
      const result = success("Test");
      expect(result).toHaveProperty("status");
      expect(result).toHaveProperty("message");
      expect(result).toHaveProperty("data");
      expect(Object.keys(result).length).toBe(3);
    });
  });

  describe("error()", () => {
    it("debe retornar un objeto con status false, mensaje y error simple", () => {
      const result = error("Fallo en proceso", "Error genérico");
      expect(result).toEqual({
        status: false,
        message: "Fallo en proceso",
        error: "Error genérico",
      });
    });

    it("debe retornar el message del error si err es un objeto Error", () => {
      const errObj = new Error("Algo salió mal");
      const result = error("Fallo en proceso", errObj);
      expect(result).toEqual({
        status: false,
        message: "Fallo en proceso",
        error: "Algo salió mal",
      });
    });

    it("debe manejar err = null correctamente", () => {
      const result = error("Fallo sin detalle");
      expect(result).toEqual({
        status: false,
        message: "Fallo sin detalle",
        error: null,
      });
    });

    it("debe manejar err = undefined correctamente", () => {
      const result = error("Fallo sin detalle", undefined);
      expect(result.status).toBe(false);
      expect(result.error).toBeNull();
    });

    it("debe preferir err.message sobre objeto error completo", () => {
      const err = new Error("Mensaje específico");
      (err as any).cause = "Causa adicional";
      const result = error("Error", err);
      expect(result.error).toBe("Mensaje específico");
      expect(result.error).not.toEqual(err);
    });

    it("debe manejar objeto sin propiedad message", () => {
      const err = { custom: "error", code: 500 };
      const result = error("Error", err);
      expect(result.status).toBe(false);
      expect(result.error).toEqual(err);
    });

    it("debe retornar estructura correcta", () => {
      const result = error("Test error");
      expect(result).toHaveProperty("status");
      expect(result).toHaveProperty("message");
      expect(result).toHaveProperty("error");
      expect(Object.keys(result).length).toBe(3);
    });

    it("debe manejar string vacío como error", () => {
      const result = error("Fallo", "");
      expect(result.error).toBe("");
    });

    it("debe manejar número como error", () => {
      const result = error("Error", 404 as any);
      expect(result.error).toBe(404);
    });
  });
});
