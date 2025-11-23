import { Router } from "express";
import dashboardRoutes from "../../routes/dashboard.routes";

jest.mock("../../controllers/dashboard/dashboard.controller");

describe("Dashboard Routes", () => {
  it("debe ser una instancia de Router", () => {
    expect(dashboardRoutes).toBeInstanceOf(Router);
  });

  it("debe tener ruta POST /concreto-por-dia", () => {
    const route = dashboardRoutes.stack.find(
      (layer) => layer.route?.path === "/concreto-por-dia"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta POST /crecimiento-mercado-por-mes", () => {
    const route = dashboardRoutes.stack.find(
      (layer) => layer.route?.path === "/crecimiento-mercado-por-mes"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta POST /tamanio-promedio-por-obra-por-mes", () => {
    const route = dashboardRoutes.stack.find(
      (layer) => layer.route?.path === "/tamanio-promedio-por-obra-por-mes"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe usar getAllConcretoPorDia como handler", () => {
    const route = dashboardRoutes.stack.find(
      (layer) => layer.route?.path === "/concreto-por-dia"
    );
    expect(route?.route?.stack[0].name).toBe("getAllConcretoPorDia");
  });

  it("debe usar getAllCrecimientoMercadoPorMes como handler", () => {
    const route = dashboardRoutes.stack.find(
      (layer) => layer.route?.path === "/crecimiento-mercado-por-mes"
    );
    expect(route?.route?.stack[0].name).toBe("getAllCrecimientoMercadoPorMes");
  });

  it("debe usar getAllTamanhoPromedioPorObraPorMes como handler", () => {
    const route = dashboardRoutes.stack.find(
      (layer) => layer.route?.path === "/tamanio-promedio-por-obra-por-mes"
    );
    expect(route?.route?.stack[0].name).toBe(
      "getAllTamanhoPromedioPorObraPorMes"
    );
  });
});
