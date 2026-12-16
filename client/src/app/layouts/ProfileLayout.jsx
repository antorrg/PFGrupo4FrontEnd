import { Outlet } from "react-router-dom";
import ProfileNavbar from "../../features/profile/components/ProfileNavbar";

const ProfileLayout = () => {
  return (
    <div className="min-h-full min-w-full flex-1 flex flex-col items-center">
      <ProfileNavbar />
      <Outlet />
    </div>
  );
};

export default ProfileLayout;
