import { handleNames } from "../server/catalog.ts";

export async function GET(request: Request) {
  return handleNames(request);
}

export async function PUT(request: Request) {
  return handleNames(request);
}

export async function DELETE(request: Request) {
  return handleNames(request);
}
