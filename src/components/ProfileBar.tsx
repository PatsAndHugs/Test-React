import ProfilePicture from "./ProfilePicture";
import logo from "/mokona.png";

function ProfileBar() {
  return (
    <div className="container mx-auto rounded-2xl bg-white/30 backdrop-blur-md justify-center space-x-5 ">
      <div className="flex">
        <div className="flex-auto">
          <ProfilePicture imgUrl={logo} />
        </div>
        <div className="flex-auto font-bold flex flex-col justify-center space-y-10">
          <p className="text-4xl">Lady Beard</p>
          <p className="text-4xl">Lady Beard</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileBar;
