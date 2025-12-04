interface Props {
  imgUrl: string;
}

function ProfilePicture({ imgUrl }: Props) {
  return (
    <div /*className="border-10 border-blue-500 border-opacity-75 rounded-full overflow-hidden h-60 w-60"*/
    >
      <img
        className="h-60 w-60 object-scale-down rounded-full object-contain"
        src={imgUrl}
      />
    </div>
  );
}

export default ProfilePicture;
