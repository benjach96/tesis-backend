import { Router } from "express";
import predictRoutes from "../../routes/predict.routes";

jest.mock("../../controllers/predict/predict.controller");

describe("Predict Routes", () => {
  it("debe ser una instancia de Router", () => {
    expect(predictRoutes).toBeInstanceOf(Router);
  });

  it("debe tener ruta POST /", () => {
    const route = predictRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe usar predictConcretoHandler como handler", () => {
    const route = predictRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route?.route?.stack[0].name).toBe("predictConcretoHandler");
  });
});
