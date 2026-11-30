import { gzipSync } from "node:zlib";
import QRCode from "qrcode";
import type { SamsungRoutineExport } from "@/lib/data/samsung-routine-exports";

/** The routine JSON exactly as Samsung writes it (escaped slash included). */
export function routineJsonText(routine: SamsungRoutineExport): string {
  return JSON.stringify(routine).replace(/\//g, "\\/");
}

/**
 * Samsung's own "Share via QR code" payload, decoded from a real QR:
 * routineplus://share_routine_qr?json_data=<urlencoded base64( uint32 BE length + gzip(json) )>
 */
export function routineShareLink(routine: SamsungRoutineExport): string {
  const json = Buffer.from(routineJsonText(routine), "utf8");
  const header = Buffer.alloc(4);
  header.writeUInt32BE(json.length);
  const data = Buffer.concat([header, gzipSync(json)]).toString("base64");
  return "routineplus://share_routine_qr?json_data=" + encodeURIComponent(data);
}

/** QR as SVG with a small FRPBOY watermark in the centre (error correction H keeps it scannable). */
export async function routineQrSvg(routine: SamsungRoutineExport): Promise<string> {
  const svg = await QRCode.toString(routineShareLink(routine), {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 2,
    color: { dark: "#000000", light: "#ffffff" },
  });
  const viewBox = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
  const size = viewBox ? Number(viewBox[1]) : 100;
  const w = size * 0.26;
  const h = size * 0.09;
  const x = (size - w) / 2;
  const y = (size - h) / 2;
  const mark =
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * 0.2}" fill="#ffffff"/>` +
    `<text x="${size / 2}" y="${size / 2 + h * 0.22}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="${h * 0.6}" fill="#000000">FRPBOY</text>`;
  return svg.replace("</svg>", mark + "</svg>");
}
