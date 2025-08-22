import Image from "next/image";
import Hero from "./Components/Hero";
// import UserInfo from "./Components/UserInfo";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function Home() {
  const session = await getServerSession(authOptions)
  return (
    <div className="mx-auto">
      <Hero />
      {/* <p className="text-2xl font-bold">FROM CLIENT COMPONENT</p> */}
      {/* <UserInfo></UserInfo>
      {JSON.stringify(session)} */}
    </div>
  );
}
