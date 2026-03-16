import { useUser } from "@clerk/react"
import { useSelector } from "react-redux"
import { type RootState } from '../../app/store';

const ProfileCard = () => {

  const { user } = useUser()
  const userState = useSelector((s: RootState) => s.auth.user)

  if (!user) return null

  return (
    <div className="card shadow-sm p-4">

      <div className="text-center mb-4">

        <img
          src={user.imageUrl}
          alt="profile"
          className="rounded-circle"
          width={120}
          height={120}
        />

        <h4 className="mt-3">{user.fullName}</h4>

        <p className="text-muted">{user.primaryEmailAddress?.emailAddress}</p>

      </div>

      <hr />

      <div className="row">

        <div className="col-6 mb-3">
          <strong>User ID</strong>
          <p>{user.id.slice(0, 10)}</p>
        </div>

        <div className="col-6 mb-3">
          <strong>Role</strong>
         {/*  <p>{user.publicMetadata?.role as string}</p> */}
          <p>{userState?.role}</p>
        </div>

        <div className="col-6 mb-3">
          <strong>Created</strong>
          <p>{new Date(user.createdAt!).toLocaleDateString()}</p>
        </div>

        <div className="col-6 mb-3">
          <strong>Last Sign In</strong>
          <p>
            {user.lastSignInAt
              ? new Date(user.lastSignInAt).toLocaleDateString()
              : "—"}
          </p>
        </div>

      </div>

    </div>
  )
}

export default ProfileCard