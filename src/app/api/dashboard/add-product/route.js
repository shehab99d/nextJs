import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// 🟢 POST => add product
export async function POST(req) {
  try {
    const body = await req.json();
    const client = await clientPromise;
    const db = client.db("groceryDB");

    const result = await db.collection("products").insertOne(body);

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// 🟢 GET => fetch all products
// export async function GET() {
//   try {
//     const client = await clientPromise;
//     const db = client.db("groceryDB");

//     const products = await db.collection("products").find().toArray();

//     return NextResponse.json(products, { status: 200 });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { success: false, error: error.message },
//       { status: 500 }
//     );
//   }
// }
