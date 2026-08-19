import React from 'react'

const ProfileHeader = ({
openModal
}) => {
  return (
    <div
  className="
    flex
    items-center
    justify-between
    mb-8
  "
>
  <div>

    <h1
      className="
        text-3xl
        font-bold
      "
    >
      Company Profile
    </h1>

    <p
      className="
        text-slate-500
        mt-1
      "
    >
      Manage company information
    </p>

  </div>

  <button
    className="
      rounded-xl
      bg-blue-600
      px-5
      py-3
      text-white
    "
    onClick={openModal}
  >
    Edit Profile
  </button>

</div>
  )
}

export default ProfileHeader
