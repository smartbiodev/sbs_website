import { NextResponse } from "next/server";
import {
  deleteDatabaseConnection,
  listDatabaseConnections,
  setActiveDatabaseConnection,
  upsertDatabaseConnection,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({
      ok: true,
      connections: listDatabaseConnections(),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to load database connections" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: number;
      name?: string;
      provider?: string;
      host?: string;
      port?: string;
      database_name?: string;
      username?: string;
      connection_string?: string;
      is_active?: boolean;
    };

    const name = (body.name ?? "").trim();
    const provider = (body.provider ?? "PostgreSQL").trim();
    const host = (body.host ?? "localhost").trim();
    const port = (body.port ?? "").trim();
    const database_name = (body.database_name ?? "").trim();
    const username = (body.username ?? "").trim();
    const connection_string = (body.connection_string ?? "").trim();

    if (!name || (!connection_string && !database_name)) {
      return NextResponse.json(
        { ok: false, error: "Connection name and database name or URI are required." },
        { status: 400 }
      );
    }

    const status =
      provider === "SQLite (Local)" || connection_string.includes("://")
        ? "Verified"
        : "Configured";

    const connection = upsertDatabaseConnection({
      id: body.id,
      name,
      provider,
      host,
      port: port || "—",
      database_name: database_name || "external_db",
      username: username || "admin",
      connection_string:
        connection_string ||
        `${provider.toLowerCase().split(" ")[0]}://${username || "user"}@${host}:${port || "5432"}/${database_name}`,
      is_active: body.is_active,
      status,
    });

    return NextResponse.json(
      { ok: true, connection, connections: listDatabaseConnections() },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save connection" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as { activeId?: number };
    if (!body.activeId || !Number.isFinite(body.activeId)) {
      return NextResponse.json(
        { ok: false, error: "Valid activeId is required" },
        { status: 400 }
      );
    }
    setActiveDatabaseConnection(body.activeId);
    return NextResponse.json({
      ok: true,
      connections: listDatabaseConnections(),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to switch database" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json(
        { ok: false, error: "Valid connection id is required" },
        { status: 400 }
      );
    }
    deleteDatabaseConnection(id);
    return NextResponse.json({
      ok: true,
      connections: listDatabaseConnections(),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to delete connection" },
      { status: 500 }
    );
  }
}
