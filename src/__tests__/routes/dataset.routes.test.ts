import { Router } from "express";
import datasetRoutes from "../../routes/dataset.routes";

jest.mock("../../controllers/dataset/dataset.controller");

describe("Dataset Routes", () => {
  it("debe ser una instancia de Router", () => {
    expect(datasetRoutes).toBeInstanceOf(Router);
  });

  it("debe tener ruta POST /upload", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/upload"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta GET /train/:id", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/train/:id"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta GET /last-dataset", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/last-dataset"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe tener ruta GET / para listar items", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route).toBeDefined();
    expect(route?.route?.stack).toBeDefined();
  });

  it("debe usar uploadDataset como handler de POST /upload", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/upload"
    );
    expect(route?.route?.stack[0].name).toBe("uploadDataset");
  });

  it("debe usar trainModel como handler de GET /train/:id", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/train/:id"
    );
    expect(route?.route?.stack[0].name).toBe("trainModel");
  });

  it("debe usar lastDataset como handler de GET /last-dataset", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/last-dataset"
    );
    expect(route?.route?.stack[0].name).toBe("lastDataset");
  });

  it("debe usar listDatasetItems como handler de GET /", () => {
    const route = datasetRoutes.stack.find(
      (layer) => layer.route?.path === "/"
    );
    expect(route?.route?.stack[0].name).toBe("listDatasetItems");
  });
});
