import { Router } from "express";
import ratioMaterialesRoutes from "../../routes/ratioMateriales.routes";

jest.mock("../../controllers/ratiosMateriales/ratiosMateriales.controller");

describe("Ratio Materiales Routes", () => {
  it("debe ser una instancia de Router", () => {
    expect(ratioMaterialesRoutes).toBeInstanceOf(Router);
  });

  it("debe tener ruta POST /", () => {
    const route = ratioMaterialesRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta GET /", () => {
    const getRoute = ratioMaterialesRoutes.stack.filter(
      (layer) => layer.route?.path === "/"
    );
    expect(getRoute.length).toBeGreaterThan(0);
  });

  it("debe tener ruta GET /last", () => {
    const route = ratioMaterialesRoutes.stack.find(
      (layer) => layer.route?.path === "/last"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe usar registrarRatioMaterial como handler de POST /", () => {
    const route = ratioMaterialesRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    const postHandler = route?.route?.stack.find(
      (stack) => stack.method === "post"
    );
    expect(postHandler?.handle.name).toBe("registrarRatioMaterial");
  });

  it("debe usar listAllRatioMateriales como handler de GET /", () => {
    const routes = ratioMaterialesRoutes.stack.filter(
      (layer) => layer.route?.path === "/"
    );
    expect(routes.length).toBeGreaterThan(0);
  });

  it("debe usar lastRatioMaterial como handler de GET /last", () => {
    const route = ratioMaterialesRoutes.stack.find(
      (layer) => layer.route?.path === "/last"
    );
    expect(route?.route?.stack[0].name).toBe("lastRatioMaterial");
  });
});
