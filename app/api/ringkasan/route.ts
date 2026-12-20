import { NextResponse } from "next/server";
import { ambilRingkasanDariVps } from "@/lib/point-api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const ringkasan = await ambilRingkasanDariVps();
    return NextResponse.json(ringkasan);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Gagal mengambil ringkasan anggota";
    return NextResponse.json({ ok: false, error: msg }, { status: 502 });
  }
}
