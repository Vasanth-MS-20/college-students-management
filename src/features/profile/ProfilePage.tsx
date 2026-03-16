import ProfileCard from "./ProfileCard"

const ProfilePage = () => {

  return (
    <div className="container mt-4">

      <h2 className="mb-4">Profile</h2>

      <div className="row justify-content-center">

        <div className="col-md-6">
          <ProfileCard />
        </div>

      </div>

    </div>
  )
}

export default ProfilePage