import mysql from "mysql2/promise";
import { getConnection } from "../../config/db";

const mockGetConnection = jest.fn();
const mockRelease = jest.fn();

jest.mock("mysql2/promise", () => ({
  createPool: jest.fn(() => ({
    getConnection: mockGetConnection,
    releaseConnection: mockRelease,
  })),
}));

describe("getConnection()", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("debe crear el pool solo una vez y retornar el mismo objeto", async () => {
    const mockConn = { release: jest.fn() };
    mockGetConnection.mockResolvedValue(mockConn);

    const pool1 = await getConnection();
    const pool2 = await getConnection();

    expect(mysql.createPool).toHaveBeenCalledTimes(1);
    expect(mockGetConnection).toHaveBeenCalledTimes(2);
    expect(pool1).toBe(pool2);
  });

  it("debe lanzar un error si getConnection falla", async () => {
    const mockError = new Error("Fallo en conexión");
    mockGetConnection.mockRejectedValueOnce(mockError);

    await expect(getConnection()).rejects.toThrow("Fallo en conexión");
  });
});
