import PlatformsTable from "./components/PlatformsTable";
import PlatformForm from "./components/PlatformForm";

const AdminPlatformsPage = () => {
  return (
    <div className="w-full my-6">
      <div className="max-w-[42rem] mx-auto px-6 text-left lg:max-w-[56rem] flex flex-col gap-4">
        <div className="dark:bg-secondary rounded-2xl">
          <PlatformForm />
        </div>
        <PlatformsTable />
      </div>
    </div>
  );
};

export default AdminPlatformsPage;
