import PopularProduct from "@/components/PopularProduct";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Home page</h1>
      <PopularProduct />
    </div>
  );
}