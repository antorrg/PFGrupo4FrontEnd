import { Suspense, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { NextUIProvider, Spinner } from "@nextui-org/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBar from "../../shared/components/NavBar/NavBar";
import Footer from "../../shared/components/Footer";

const RootLayout = () => {
  const navigate = useNavigate();
  const bgPage = useSelector((state) => state.bgPage);

  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <NextUIProvider navigate={navigate}>
      <div className="my-0 mx-auto flex flex-col items-center justify-between min-h-screen dark:bg-primary">
        {bgPage && (
          <div
            className="bg-cover bg-center opacity-70 w-full h-screen absolute -z-10 top-0 left-0"
            style={{ backgroundImage: `url(${bgPage})` }}
          >
            <div className="bg-gradient-to-t from-white to-transparent w-full h-[50%] bottom-0 absolute" />
          </div>
        )}
        <NavBar />
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center min-h-[300px]">
              <Spinner color="secondary" size="lg" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
        <Footer />
      </div>
      <ToastContainer />
    </NextUIProvider>
  );
};

export default RootLayout;
