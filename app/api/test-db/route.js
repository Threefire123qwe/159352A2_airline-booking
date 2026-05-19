import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();

    await db.collection("test").insertOne({
      message: "MongoDB connected",
      createdAt: new Date(),
    });

    return Response.json({
      ok: true,
      message: "Connected to MongoDB successfully",
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}