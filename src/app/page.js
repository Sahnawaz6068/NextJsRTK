import AddEmployess from "./Components/AddEmployess";
import ShowEmployess from "./Components/ShowEmployess";

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen ">
      <div>
        <div className=" ">
          <AddEmployess />
        </div>
        <div className=" ">
          <ShowEmployess />
        </div>
      </div>
    </div>
  );
}
