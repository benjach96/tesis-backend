import { Router } from "express";
import stockMaterialRoutes from "../../routes/stockMaterial.routes";

jest.mock("../../controllers/stock_material/stockMaterial.controller");

describe("Stock Material Routes", () => {
  it("debe ser una instancia de Router", () => {
    expect(stockMaterialRoutes).toBeInstanceOf(Router);
  });

  it("debe tener ruta POST /", () => {
    const route = stockMaterialRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta GET /last", () => {
    const route = stockMaterialRoutes.stack.find(
      (layer) => layer.route?.path === "/last"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe usar registrarStockMaterial como handler de POST /", () => {
    const route = stockMaterialRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route?.route?.stack[0].name).toBe("registrarStockMaterial");
  });

  it("debe usar lastStockMaterial como handler de GET /last", () => {
    const route = stockMaterialRoutes.stack.find(
      (layer) => layer.route?.path === "/last"
    );
    expect(route?.route?.stack[0].name).toBe("lastStockMaterial");
  });
});
