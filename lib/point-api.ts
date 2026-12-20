export type PendaftarInput = {
  nomor: string;
  nama_lengkap: string;
  tanggal_lahir: string;
  alamat: string;
  plat: string;
  tipe_warna_unit: string;
};

export type PendaftarResult = {
  ok: boolean;
  sudahDisetujui: boolean;
  langsungAktif: boolean;
  nomor: string;
  nama_lengkap: string;
  status: string;
};

export type RingkasanAnggota = {
  total: number;
  aktif_di_grup: number;
  per_status: { status: string; jumlah: number }[];
  kurang_per_kolom: Record<string, number>;
};

const DEFAULT_API_URL = "https://point-api.duckdns.org";

export function getPointApiUrl(): string {
  return (process.env.POINT_API_URL?.trim() || DEFAULT_API_URL).replace(/\/+$/, "");
}

function getFormSecret(): string {
  const secret = process.env.FORM_SECRET?.trim();
  if (!secret) {
    throw new Error("FORM_SECRET belum diatur di environment");
  }
  return secret;
}

export async function kirimPendaftarKeVps(input: PendaftarInput): Promise<{
  status: number;
  data: Record<string, unknown>;
}> {
  const res = await fetch(`${getPointApiUrl()}/api/formulir`, {
    method: "POST",
    signal: AbortSignal.timeout(12_000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getFormSecret()}`,
    },
    body: JSON.stringify(input),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { status: res.status, data };
}

export async function ambilRingkasanDariVps(): Promise<RingkasanAnggota> {
  const res = await fetch(`${getPointApiUrl()}/api/ringkasan`, {
    method: "GET",
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) {
    throw new Error(`API ringkasan membalas HTTP ${res.status}`);
  }
  return (await res.json()) as RingkasanAnggota;
}
