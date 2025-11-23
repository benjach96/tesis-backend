import { Router } from "express";
import capacidadAlmacenamiento from "../../routes/capacidadAlmacenamiento.routes";

jest.mock(
  "../../controllers/capacidad_almacenamiento/capacidadAlmacenamiento.controller"
);

describe("Capacidad Almacenamiento Routes", () => {
  it("debe ser una instancia de Router", () => {
    expect(capacidadAlmacenamiento).toBeInstanceOf(Router);
  });

  it("debe tener ruta POST /", () => {
    const route = capacidadAlmacenamiento.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta GET /last", () => {
    const route = capacidadAlmacenamiento.stack.find(
      (layer) => layer.route?.path === "/last"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe usar registrarCapacidadAlmacenamiento como handler de POST /", () => {
    const route = capacidadAlmacenamiento.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route?.route?.stack[0].name).toBe(
      "registrarCapacidadAlmacenamiento"
    );
  });

  it("debe usar lastCapacidadAlmacenamiento como handler de GET /last", () => {
    const route = capacidadAlmacenamiento.stack.find(
      (layer) => layer.route?.path === "/last"
    );
    expect(route?.route?.stack[0].name).toBe("lastCapacidadAlmacenamiento");
  });
});
