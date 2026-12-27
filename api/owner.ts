import { handleOwner } from "../server/catalog.ts";

export async function GET(request: Request) {
  return handleOwner(request);
}

export async function POST(request: Request) {
  return handleOwner(request);
}

export async function DELETE(request: Request) {
  return handleOwner(request);
}
