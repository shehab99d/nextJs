// import dbConnect from "@/lib/dbConnect";
// import User from "@/models/User";
// import bcrypt from "bcryptjs";

// export async function POST(req) {
//   try {
//     await dbConnect(); // MongoDB connect

//     const { name, email, password } = await req.json();

//     if (!name || !email || !password) {
//       return new Response(JSON.stringify({ error: "All fields are required" }), { status: 400 });
//     }

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return new Response(JSON.stringify({ error: "User already exists" }), { status: 400 });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Save user
//     const user = await User.create({ name, email, password: hashedPassword });

//     return new Response(JSON.stringify({ message: "User registered successfully", user }), { status: 201 });

//   } catch (err) {
//     console.error(err);
//     return new Response(JSON.stringify({ error: "Error registering user" }), { status: 500 });
//   }
// }
