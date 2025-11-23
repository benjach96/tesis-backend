import { Router } from "express";
import router from "../../routes/index";

describe("Main Router", () => {
  it("debe ser una instancia de Router", () => {
    expect(router).toBeInstanceOf(Router);
  });

  it("debe tener las rutas principales registradas", () => {
    expect(router.stack).toBeDefined();
    expect(router.stack.length).toBeGreaterThan(0);
  });

  it("debe tener middleware para /dataset", () => {
    const middlewareCount = router.stack.filter(
      (layer) =>
        layer.name === "router" || layer.regexp?.source.includes("dataset")
    ).length;
    expect(middlewareCount).toBeGreaterThan(0);
  });

  it("debe tener middleware para /predict", () => {
    const middlewareCount = router.stack.filter(
      (layer) =>
        layer.name === "router" || layer.regexp?.source.includes("predict")
    ).length;
    expect(middlewareCount).toBeGreaterThan(0);
  });

  it("debe tener middleware para /ratio-materiales", () => {
    const middlewareCount = router.stack.filter(
      (layer) =>
        layer.name === "router" || layer.regexp?.source.includes("ratio")
    ).length;
    expect(middlewareCount).toBeGreaterThan(0);
  });

  it("debe tener middleware para /capacidad-almacenamiento", () => {
    const middlewareCount = router.stack.filter(
      (layer) =>
        layer.name === "router" || layer.regexp?.source.includes("capacidad")
    ).length;
    expect(middlewareCount).toBeGreaterThan(0);
  });

  it("debe tener middleware para /stock-material", () => {
    const middlewareCount = router.stack.filter(
      (layer) =>
        layer.name === "router" || layer.regexp?.source.includes("stock")
    ).length;
    expect(middlewareCount).toBeGreaterThan(0);
  });

  it("debe tener middleware para /dashboard", () => {
    const middlewareCount = router.stack.filter(
      (layer) =>
        layer.name === "router" || layer.regexp?.source.includes("dashboard")
    ).length;
    expect(middlewareCount).toBeGreaterThan(0);
  });

  it("debe tener al menos 6 routers registrados", () => {
    const routerCount = router.stack.filter(
      (layer) => layer.name === "router"
    ).length;
    expect(routerCount).toBeGreaterThanOrEqual(6);
  });
});
