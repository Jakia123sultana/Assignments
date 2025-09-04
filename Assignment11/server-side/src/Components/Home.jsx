import { useLoaderData } from "react-router";
import Categories from "./Categories";
import Banner from "./shared/Banner";
import LeftAside from "./shared/LeftAside";
import RightAside from "./shared/RightAside";

export default function Home() {
  const data = useLoaderData();
  console.log(data);
  return (
    <>
    <Banner/>
       <main className="w-11/12 mx-auto my-3  grid grid-cols-12 gap-5">
        <aside className="col-span-3 sticky top-0 h-fit">
         <LeftAside/>
        </aside>
        <section className="main col-span-6">
         <Categories/>
        </section>
        <aside className="col-span-3 sticky top-0 h-fit">
        <RightAside/>
        </aside>
      </main> 
    </>
  );
}