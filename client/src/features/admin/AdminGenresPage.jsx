import GenresTable from "./components/GenresTable";
import GenreForm from "./components/GenreForm";

const AdminGenresPage = () => {
  return (
    <div className="w-full my-6">
      <div className="max-w-[42rem] mx-auto px-6 text-left lg:max-w-[56rem] flex flex-col gap-4">
        <div className="dark:bg-secondary rounded-2xl">
          <GenreForm />
        </div>
        <GenresTable />
      </div>
    </div>
  );
};

export default AdminGenresPage;
