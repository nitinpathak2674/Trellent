import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("RECEIVED:", body);

    const response = await fetch(
      "https://hook.eu1.make.com/6jbyf8vj31u785ywmbx41bddkgiwwlld",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: body.name,
          email: body.email,
          whatsapp: body.whatsapp,
        }),
      }
    );

    console.log("STATUS:", response.status);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}